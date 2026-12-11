#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fetchPosts, resolveFeed, validateFeed } from "./lib/home-feed.mjs";

const endpoint = process.env.PUBLIC_WP_GRAPHQL_URL ?? "https://hello-robot.ru/graphql";
const output = resolve(process.argv[2] ?? "docs/hellorobot-feed.json");
const snapshotOutput = resolve(
  process.env.HELLOROBOT_FEED_SNAPSHOT_OUTPUT ?? "docs/hellorobot-feed.snapshot.json",
);
const snapshotPath = resolve("src/shared/data/posts.snapshot.json");

async function loadLive() {
  return fetchPosts({ endpoint });
}

async function loadSnapshot() {
  const serviceSnapshotPath = process.env.DATA_SERVICE_SNAPSHOT_DIR
    ? resolve(process.env.DATA_SERVICE_SNAPSHOT_DIR, "posts.snapshot.json")
    : undefined;
  const snapshots = [];
  for (const path of [serviceSnapshotPath, snapshotPath].filter(Boolean)) {
    try {
      const snapshot = JSON.parse(await readFile(path, "utf8"));
      const nodes = snapshot?.posts?.nodes;
      if (Array.isArray(nodes)) snapshots.push(nodes);
    } catch (error) {
      if (error.code !== "ENOENT")
        console.warn(`Ignoring invalid feed snapshot ${path}: ${error.message}`);
    }
  }
  return snapshots;
}

const items = await resolveFeed({ loadLive, loadSnapshots: loadSnapshot });

const feed = { version: 1, source: "hellorobot", generatedAt: new Date().toISOString(), items };
validateFeed(feed);
await writeFile(output, `${JSON.stringify(feed, null, 2)}\n`, "utf8");
const snapshotFeed = {
  ...feed,
  items: items.map((item) => ({ ...item, provenance: "hellorobot-snapshot" })),
};
await writeFile(snapshotOutput, `${JSON.stringify(snapshotFeed, null, 2)}\n`, "utf8");
console.log(`Wrote ${items.length} items (${items[0].provenance}) to ${output}`);
