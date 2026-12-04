import { access, copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.resolve(
  process.env.DATA_SERVICE_REPO ?? path.join(root, "..", "data-service"),
  "proto/data/v1/data.proto",
);
const target = path.join(root, "proto/data/v1/data.proto");
await access(source);
await mkdir(path.dirname(target), { recursive: true });
await copyFile(source, target);
console.log(`Synced Data Service contract from ${source}`);
