import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, open, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const MAX_OBJECT_BYTES = 64 * 1024 * 1024;

function safeRelativePath(value) {
  const normalized = value.replaceAll("\\", "/");
  const parts = normalized.split("/");
  if (
    !normalized ||
    path.posix.isAbsolute(normalized) ||
    normalized.includes(":") ||
    normalized.includes("\0") ||
    parts.some((part) => part === ".." || part === "." || part === "")
  ) {
    throw new Error(`Unsafe Data Service resource path: ${value}`);
  }
  return parts.join(path.sep);
}

async function hashFile(filePath) {
  try {
    const info = await stat(filePath);
    const hash = createHash("sha256");
    for await (const chunk of createReadStream(filePath)) hash.update(chunk);
    return { sizeBytes: info.size, sha256: hash.digest("hex") };
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

function readManifest(filePath) {
  return readFile(filePath, "utf8")
    .then((value) => {
      const manifest = JSON.parse(value);
      return manifest?.version === 1 && manifest.objects && typeof manifest.objects === "object"
        ? manifest.objects
        : {};
    })
    .catch((error) => {
      if (error.code === "ENOENT" || error instanceof SyntaxError) return {};
      throw error;
    });
}

function callRpc(client, method, request, metadata) {
  return new Promise((resolve, reject) => {
    client[method](request, metadata, (error, value) => (error ? reject(error) : resolve(value)));
  });
}

async function downloadObject(raw, metadata, version, destination, validateFile, keepCase) {
  const temporary = `${destination}.partial-${process.pid}`;
  const handle = await open(temporary, "w");
  const hash = createHash("sha256");
  let sizeBytes = 0;
  let sequence = 0;
  try {
    const stream = raw[keepCase ? "GetObject" : "getObject"](
      { [keepCase ? "version_id" : "versionId"]: version.versionId },
      metadata,
    );
    for await (const chunk of stream) {
      if (Number(chunk.sequence) !== sequence++)
        throw new Error(`Out-of-order chunks for ${version.datasetId}`);
      const bytes = Buffer.from(chunk.data);
      sizeBytes += bytes.length;
      if (sizeBytes > Number(version.sizeBytes) || sizeBytes > MAX_OBJECT_BYTES) {
        stream.cancel();
        throw new Error(`Oversized Data Service object: ${version.datasetId}`);
      }
      hash.update(bytes);
      await handle.write(bytes);
    }
    await handle.sync();
  } catch (error) {
    await handle.close();
    await rm(temporary, { force: true });
    throw error;
  }
  await handle.close();
  const sha256 = hash.digest("hex");
  if (sizeBytes !== Number(version.sizeBytes) || sha256 !== version.sha256) {
    await rm(temporary, { force: true });
    throw new Error(`Size or SHA-256 mismatch for ${version.datasetId}`);
  }
  try {
    if (validateFile) await validateFile(temporary);
  } catch (error) {
    await rm(temporary, { force: true });
    throw error;
  }
  await rename(temporary, destination);
  return { sizeBytes, sha256 };
}

export async function syncDataServiceObjects({
  cacheRoot,
  catalog,
  raw,
  metadata,
  items,
  validate,
  keepCase = false,
}) {
  const manifestPath = path.join(cacheRoot, "manifest.json");
  const previous = await readManifest(manifestPath);
  const objects = {};
  const files = [];
  const summary = { unchanged: 0, identicalContent: 0, downloaded: 0, downloadedBytes: 0 };
  await mkdir(cacheRoot, { recursive: true });

  for (const item of items) {
    const relativePath = safeRelativePath(item.relativePath);
    const destination = path.join(cacheRoot, ...relativePath.split(path.sep));
    const rawVersion = item.version
      ? item.version
      : item.versionId
        ? await callRpc(
            catalog,
            keepCase ? "GetDatasetVersion" : "getDatasetVersion",
            {
              [keepCase ? "version_id" : "versionId"]: item.versionId,
            },
            metadata,
          )
        : await callRpc(
            catalog,
            keepCase ? "GetCurrentDatasetVersion" : "getCurrentDatasetVersion",
            {
              [keepCase ? "dataset_id" : "datasetId"]: item.datasetId,
            },
            metadata,
          );
    const version = {
      versionId: rawVersion.versionId ?? rawVersion.version_id,
      datasetId: item.datasetId,
      sizeBytes: rawVersion.sizeBytes ?? rawVersion.size_bytes,
      sha256: rawVersion.sha256,
    };
    const old = previous[item.datasetId];
    const sameVersion =
      old?.versionId === version.versionId &&
      old?.relativePath === relativePath &&
      old?.sizeBytes === Number(version.sizeBytes) &&
      old?.sha256 === version.sha256;
    const existing = await hashFile(destination);
    const matches =
      existing &&
      existing.sizeBytes === Number(version.sizeBytes) &&
      existing.sha256 === version.sha256;
    if (!matches) {
      await mkdir(path.dirname(destination), { recursive: true });
      await downloadObject(
        raw,
        metadata,
        version,
        destination,
        validate && ((filePath) => validate(item, filePath)),
        keepCase,
      );
      summary.downloaded += 1;
      summary.downloadedBytes += Number(version.sizeBytes);
    } else if (validate) {
      await validate(item, destination);
    }
    if (matches) {
      if (sameVersion) summary.unchanged += 1;
      else summary.identicalContent += 1;
    }
    objects[item.datasetId] = {
      versionId: version.versionId,
      relativePath,
      sizeBytes: Number(version.sizeBytes),
      sha256: version.sha256,
    };
    if (item.outputPath) files.push({ source: destination, relative: item.outputPath });
  }

  const temporary = `${manifestPath}.partial-${process.pid}`;
  await writeFile(temporary, `${JSON.stringify({ version: 1, objects }, null, 2)}\n`, "utf8");
  await rename(temporary, manifestPath);
  console.log(
    `Data Service cache: objects=${items.length} unchanged=${summary.unchanged} identicalContent=${summary.identicalContent} downloaded=${summary.downloaded} downloadedBytes=${summary.downloadedBytes}`,
  );
  return { files, objects };
}
