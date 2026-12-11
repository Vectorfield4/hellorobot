import assert from "node:assert/strict";
import test from "node:test";
import { fetchPosts, normalizePosts, resolveFeed, validateFeed } from "./home-feed.mjs";

const validPost = {
  id: "post-1",
  slug: "robot-news",
  title: "Новый робот",
  excerpt: "<p>Проверяемая новость &amp; данные</p>",
  date: "2026-12-10T10:00:00Z",
};

test("maps live posts to the portable Russian feed contract", () => {
  const [item] = normalizePosts([validPost], "hellorobot-live");
  assert.deepEqual(item, {
    source: "hellorobot",
    id: "post-1",
    lang: "ru",
    title: "Новый робот",
    excerpt: "Проверяемая новость & данные",
    publishedAt: "2026-12-10T10:00:00.000Z",
    canonicalUrl: "https://hello-robot.ru/news/robot-news/",
    provenance: "hellorobot-live",
  });
});

test("filters drafts and future posts, then deduplicates and sorts stably", () => {
  const future = { ...validPost, id: "future", date: "2999-01-01" };
  const draft = { ...validPost, id: "draft", status: "draft" };
  const duplicate = { ...validPost, title: "Retold title" };
  const older = { ...validPost, id: "older", date: "2026-12-09T10:00:00Z" };
  const items = normalizePosts([older, validPost, duplicate, future, draft], "hellorobot-live");
  assert.deepEqual(
    items.map(({ id }) => id),
    ["post-1", "older"],
  );
});

test("empty and malformed live results fall back to the first valid snapshot", async () => {
  const snapshots = [[], [validPost]];
  const items = await resolveFeed({
    loadLive: async () => [],
    loadSnapshots: async () => snapshots,
  });
  assert.equal(items[0].provenance, "hellorobot-snapshot");

  const malformedFallback = await resolveFeed({
    loadLive: async () => {
      throw new Error("Malformed WPGraphQL response");
    },
    loadSnapshots: async () => [[validPost]],
  });
  assert.equal(malformedFallback[0].id, "post-1");
});

test("rejects malformed GraphQL envelopes and propagates request timeouts to fetch", async () => {
  await assert.rejects(
    fetchPosts({
      endpoint: "https://example.test/graphql",
      fetchImpl: async () => ({ ok: true, json: async () => ({ data: {} }) }),
    }),
    /Malformed WPGraphQL response/,
  );
  let requestSignal;
  await assert.rejects(
    fetchPosts({
      endpoint: "https://example.test/graphql",
      timeoutMs: 15,
      fetchImpl: async (_url, options) => {
        requestSignal = options.signal;
        throw new Error("timeout");
      },
    }),
    /timeout/,
  );
  assert.ok(requestSignal instanceof AbortSignal);
});

test("rejects invalid snapshots and feed items, including mojibake", () => {
  assert.deepEqual(
    normalizePosts([{ ...validPost, title: "РіСѓРјР°РЅРѕРёРґ" }], "hellorobot-snapshot"),
    [],
  );
  assert.throws(
    () =>
      validateFeed({
        version: 1,
        source: "hellorobot",
        generatedAt: new Date().toISOString(),
        items: [
          { ...normalizePosts([validPost], "hellorobot-live")[0], title: "РіСѓРјР°РЅРѕРёРґ" },
        ],
      }),
    /Invalid feed item/,
  );
});
