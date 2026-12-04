import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { syncDataServiceObjects } from "./lib/data-service-object-sync.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const snapshotDirectory = path.join(root, ".data-service");

if (process.env.DATA_SERVICE_ADDR) {
  const grpc = await import("@grpc/grpc-js");
  const protoLoader = await import("@grpc/proto-loader");
  const protoPath = path.join(root, "proto", "data", "v1", "data.proto");
  const definition = protoLoader.loadSync(protoPath, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
  });
  const proto = grpc.loadPackageDefinition(definition).data.v1;
  const credentials = grpc.credentials.createInsecure();
  const metadata = new grpc.Metadata();
  if (process.env.DATA_SERVICE_TOKEN)
    metadata.set("authorization", `Bearer ${process.env.DATA_SERVICE_TOKEN}`);
  const catalog = new proto.CatalogService(process.env.DATA_SERVICE_ADDR, credentials);
  const raw = new proto.RawObjectService(process.env.DATA_SERVICE_ADDR, credentials);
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
    await syncDataServiceObjects({
      cacheRoot: snapshotDirectory,
      catalog,
      raw,
      metadata,
      items,
      keepCase: true,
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
    catalog.close();
    raw.close();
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
