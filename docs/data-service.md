# Data Service archive

Run `scripts/import-data-service.ps1` to archive the canonical global news
source list and robotics-company source catalog. The dataset IDs are stable;
content SHA-256 keys make unchanged imports idempotent.

The post and product snapshots are also present in the shared archive. Configure
`DATA_SERVICE_ADDR` (default `127.0.0.1:50071`). The script uses the sibling
`data-service` checkout unless `DATA_SERVICE_REPO` is set. Set
`DATA_SERVICE_IMPORTER` to reuse a separately built Data Service executable.

`npm run build` downloads the current source catalog, post snapshot, and product
snapshot over gRPC when `DATA_SERVICE_ADDR` is set, validates their sizes,
SHA-256 values, and JSON shapes, then aliases those immutable snapshots into
Astro's server-side build. Without that environment variable, the repository's
local files remain the build inputs. Refresh the vendored proto with
`npm run sync:data-service-proto`.
