#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { validateFeed } from "./lib/home-feed.mjs";

const file = resolve(process.argv[2] ?? "docs/hellorobot-feed.json");
const feed = JSON.parse(await readFile(file, "utf8"));
validateFeed(feed);
console.log(`Valid HELL feed: ${feed.items.length} items (${file})`);
