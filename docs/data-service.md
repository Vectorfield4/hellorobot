# Data Service archive

Run `scripts/import-data-service.ps1` to archive the canonical global news
source list and robotics-company source catalog. The dataset IDs are stable;
content SHA-256 keys make unchanged imports idempotent.

The post and product snapshots are also present in the shared archive. Configure
`DATA_SERVICE_ADDR` (default `127.0.0.1:50071`). The script uses the sibling
`data-service` checkout unless `DATA_SERVICE_REPO` is set. Set
`DATA_SERVICE_IMPORTER` to reuse a separately built Data Service executable.

`npm run build` uses the pinned `@vectorfield4/data-service-client` 0.1.0 SDK
package in `vendor/vectorfield4-data-service-client-0.1.0.tgz`. When
`DATA_SERVICE_ADDR` is set, the build downloads the current source catalog, post
snapshot, and product snapshot over gRPC, validates size/SHA-256 and JSON shape,
then aliases those immutable snapshots into Astro's server-side build. The
verified versioned export and safe metadata retries come from the SDK; this
repository retains its JSON validation and local cache manifest. Without
`DATA_SERVICE_ADDR`, local project files remain the build inputs. The build does
not need a Data Service checkout. The separate `npm run sync:data-service-proto`
command refreshes this repository's proto snapshot during development. Set
`DATA_SERVICE_SNAPSHOT_DIR` to use an isolated or alternate build cache; by
default the project uses `.data-service`.

The SDK tarball is a pinned internal release artifact, SHA-256
`8e8897c843f4ed5d0721b9a9b5d02e902b0f9d2f5a07a82e9bab5811fd6740d1`. To update
it, pack the intended version from the Data Service Node SDK, replace the
versioned file, and refresh `package-lock.json`; do not install from an adjacent
checkout in CI.
