# Hellorobot article feed

`npm run feed:export` writes the v1 envelope to `docs/hellorobot-feed.json` and a last-known-good copy to `docs/hellorobot-feed.snapshot.json`. Both files can be copied to LoginAI's `content/feeds/hellorobot.json` and `content/feeds/hellorobot.snapshot.json`; LoginAI does not need this repository at build time.

The exporter reads public posts from `PUBLIC_WP_GRAPHQL_URL` (default `https://hello-robot.ru/graphql`). It accepts only published, non-future records with readable Russian title and excerpt, removes duplicate IDs, sorts by publication time then ID, strips HTML from excerpts, and builds canonical `/news/<slug>/` URLs. The language is explicitly `ru`; this feed does not claim that a Russian post has an English translation.

If the live request fails or has no usable posts, the exporter checks `posts.snapshot.json` in `DATA_SERVICE_SNAPSHOT_DIR` first when configured, then `src/shared/data/posts.snapshot.json`. It skips malformed, empty, future-only, or mojibake snapshots. `provenance` is `hellorobot-live` or `hellorobot-snapshot`. `generatedAt` is the export time in UTC; a snapshot-backed feed retains its original post dates and is marked as a snapshot so consumers can show its age.

Run `npm run feed:validate -- <path>` to validate an artifact. `scripts/fixtures/hellorobot-feed-v1.sample.json` is the portable contract example. No WordPress credential is used by this read-only exporter, and no credential is needed in the browser.
