import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dataServiceClient from "@vectorfield4/data-service-client";
import { syncDataServiceObjects } from "./lib/data-service-object-sync.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const snapshotDirectory = process.env.DATA_SERVICE_SNAPSHOT_DIR || path.join(root, ".data-service");
const { DataClient } = dataServiceClient;

if (process.env.DATA_SERVICE_ADDR) {
  const client = new DataClient(process.env.DATA_SERVICE_ADDR, {
    token: process.env.DATA_SERVICE_TOKEN,
  });
  const items = [
    {
      datasetId: "hellorobot/source-catalog/global-news-v1",
      relativePath: "sources.json",
      expectedShape: "array",
    },
    {
      datasetId: "hellorobot/posts.snapshot.json",
      relativePath: "posts.snapshot.json",
      expectedShape: "object",
    },
    {
      datasetId: "hellorobot/products.snapshot.json",
      relativePath: "products.snapshot.json",
      expectedShape: "object",
    },
  ];

  try {
    await client.ready;
    await syncDataServiceObjects({
      cacheRoot: snapshotDirectory,
      client,
      items,
      validate: async (item, filePath) => {
        const parsed = JSON.parse(await readFile(filePath, "utf8"));
        if (
          (item.expectedShape === "array" && !Array.isArray(parsed)) ||
          (item.expectedShape === "object" &&
            (parsed === null || Array.isArray(parsed) || typeof parsed !== "object"))
        ) {
          throw new Error(`Unexpected JSON shape for ${item.datasetId}`);
        }
      },
    });
  } finally {
    client.close();
  }
  process.env.DATA_SERVICE_SNAPSHOT_DIR = snapshotDirectory;
}

const astroCli = path.join(root, "node_modules", "astro", "bin", "astro.mjs");
const build = spawn(process.execPath, [astroCli, "build"], {
  cwd: root,
  env: process.env,
  stdio: "inherit",
});
build.on("error", (error) => {
  console.error(error);
  process.exitCode = 1;
});
build.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
