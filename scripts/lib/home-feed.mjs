const MOJIBAKE_MARKERS = /Р[\u0400-\u052f][РС][\u0400-\u052f]|вЂ[А-я]/u;

export function plainText(value = "") {
  return String(value)
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(Number.parseInt(n, 16)))
    .replace(/\s+/g, " ")
    .trim();
}

export function isMojibake(text) {
  return MOJIBAKE_MARKERS.test(text);
}

export function normalizePosts(nodes, provenance, now = Date.now()) {
  if (!Array.isArray(nodes)) throw new Error("Post nodes must be an array");
  const seen = new Set();
  return nodes
    .flatMap((post) => {
      if (!post || typeof post !== "object") return [];
      if (post.status && post.status !== "publish") return [];
      const slug = String(post.slug ?? "").trim();
      const id = String(post.id ?? slug).trim();
      const title = plainText(post.title ?? "");
      const excerpt = plainText(post.excerpt ?? "");
      const publishedAt = new Date(post.date ?? "");
      if (!slug || !id || !title || !excerpt || isMojibake(`${title} ${excerpt}`)) return [];
      if (!Number.isFinite(publishedAt.getTime()) || publishedAt.getTime() > now) return [];
      if (seen.has(id)) return [];
      seen.add(id);
      return [
        {
          source: "hellorobot",
          id,
          lang: "ru",
          title,
          excerpt: excerpt.slice(0, 500),
          publishedAt: publishedAt.toISOString(),
          canonicalUrl: `https://hello-robot.ru/news/${encodeURIComponent(slug)}/`,
          provenance,
        },
      ];
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));
}

export function validateFeed(feed, now = Date.now()) {
  if (
    feed?.version !== 1 ||
    feed?.source !== "hellorobot" ||
    !Number.isFinite(Date.parse(feed.generatedAt))
  )
    throw new Error("Invalid HELL feed envelope");
  if (!Array.isArray(feed.items)) throw new Error("Feed items must be an array");
  const ids = new Set();
  for (const item of feed.items) {
    if (
      item.source !== "hellorobot" ||
      !item.id ||
      item.lang !== "ru" ||
      !item.title ||
      !item.excerpt ||
      isMojibake(`${item.title} ${item.excerpt}`) ||
      !Number.isFinite(Date.parse(item.publishedAt)) ||
      Date.parse(item.publishedAt) > now ||
      !/^https:\/\//.test(item.canonicalUrl) ||
      !["hellorobot-live", "hellorobot-snapshot"].includes(item.provenance)
    )
      throw new Error(`Invalid feed item: ${item.id ?? "(missing id)"}`);
    if (ids.has(item.id)) throw new Error(`Duplicate feed id: ${item.id}`);
    ids.add(item.id);
  }
  return true;
}

export async function fetchPosts({ endpoint, fetchImpl = fetch, timeoutMs = 10_000 }) {
  const response = await fetchImpl(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      query:
        "query HomeFeedPosts($first: Int!) { posts(first: $first) { nodes { id slug title date excerpt status } } }",
      variables: { first: 100 },
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new Error(`WPGraphQL HTTP ${response.status}`);
  const json = await response.json();
  if (!json?.data || json.errors?.length || !Array.isArray(json.data.posts?.nodes)) {
    throw new Error("Malformed WPGraphQL response");
  }
  return json.data.posts.nodes;
}

export async function resolveFeed({ loadLive, loadSnapshots }) {
  let liveError;
  try {
    const items = normalizePosts(await loadLive(), "hellorobot-live");
    if (items.length) return items;
    liveError = new Error("WPGraphQL yielded no valid feed items");
  } catch (error) {
    liveError = error;
  }
  for (const nodes of await loadSnapshots()) {
    const items = normalizePosts(nodes, "hellorobot-snapshot");
    if (items.length) return items;
  }
  throw new Error(
    `Live source unavailable (${liveError.message}); snapshot has no valid readable items`,
  );
}
