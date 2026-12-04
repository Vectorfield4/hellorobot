import { createHash, randomBytes } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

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

async function downloadObject(client, version, destination, validateFile) {
  const temporary = `${destination}.verified-${process.pid}-${randomBytes(8).toString("hex")}`;
  try {
    await client.exportVersion(version.versionId, temporary);
    if (validateFile) await validateFile(temporary);
    await rename(temporary, destination);
    return { sizeBytes: Number(version.sizeBytes), sha256: version.sha256 };
  } catch (error) {
    await rm(temporary, { force: true });
    throw error;
  }
}

export async function syncDataServiceObjects({ cacheRoot, client, items, validate }) {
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
        ? await client.getDatasetVersion(item.versionId)
        : await client.getCurrentDatasetVersion(item.datasetId);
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
        client,
        version,
        destination,
        validate && ((filePath) => validate(item, filePath)),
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
