import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { syncDataServiceObjects } from "./data-service-object-sync.mjs";

test("uses the pinned SDK client and reuses a verified snapshot cache", async (t) => {
  const tempRoot = process.env.DATA_SERVICE_SMOKE_TMP || os.tmpdir();
  const cacheRoot = await mkdtemp(path.join(tempRoot, "hellorobot-data-service-sdk-"));
  t.after(() => rm(cacheRoot, { recursive: true, force: true }));

  const payload = Buffer.from('{"posts":[]}\n');
  const version = {
    version_id: "hellorobot-version-v1",
    dataset_id: "hellorobot/posts.snapshot.json",
    size_bytes: String(payload.length),
    sha256: "01a3b8bdd0e07df72859f79dbb56815b04e7e41ca3eea9f7823340910480ac34",
  };
  let versionReads = 0;
  let exports = 0;
  const client = {
    async getCurrentDatasetVersion(datasetId) {
      assert.equal(datasetId, version.dataset_id);
      versionReads += 1;
      return version;
    },
    async exportVersion(versionId, destination) {
      assert.equal(versionId, version.version_id);
      exports += 1;
      await writeFile(destination, payload, { flag: "wx" });
      return version;
    },
  };
  const item = {
    datasetId: version.dataset_id,
    relativePath: "posts.snapshot.json",
    expectedShape: "object",
  };
  const validate = async (_item, filePath) => {
    const parsed = JSON.parse(await readFile(filePath, "utf8"));
    assert.equal(Array.isArray(parsed), false);
    assert.equal(typeof parsed, "object");
  };

  await syncDataServiceObjects({ cacheRoot, client, items: [item], validate });
  await syncDataServiceObjects({ cacheRoot, client, items: [item], validate });

  assert.equal(versionReads, 2);
  assert.equal(exports, 1);
  assert.deepEqual(JSON.parse(await readFile(path.join(cacheRoot, "manifest.json"), "utf8")), {
    version: 1,
    objects: {
      [version.dataset_id]: {
        versionId: version.version_id,
        relativePath: item.relativePath,
        sizeBytes: payload.length,
        sha256: version.sha256,
      },
    },
  });
});
