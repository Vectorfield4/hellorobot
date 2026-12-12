# Development workflow

This document records Hellorobot's project-specific development, verification,
and deployment rules. The shared workflow for MVP projects lives in
[`../../AGENTS.md`](../../AGENTS.md); the root [`AGENTS.md`](../AGENTS.md) remains the
source of truth for the news content pipeline.

## Runtime and commands

Use Node.js 24 or newer (`package.json` declares `>=24.0.0`). Install the
locked dependencies with `npm ci`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts Astro's local development server. |
| `npm run lint` | Runs `biome check .` across the repository. |
| `npm run test` | Runs Vitest, then Node's test runner for the two tests under `scripts/lib/`. |
| `npm run build` | Runs `tsc -b`, then `scripts/build-with-data-service.mjs` to build the Astro static site. |
| `npm run preview` | Serves the built static site locally. |
| `npm run format` | Runs `biome format --write .`; this writes formatting changes across the repository. |
| `npm run feed:export` | Exports the home feed. |
| `npm run feed:validate` | Validates the home feed. |
| `npm run sync:data-service-proto` | Refreshes the checked-in Data Service proto snapshot. |

The repository is an Astro static site; there is no Rust application build.
For a change, state its acceptance checks before implementation and update or
add acceptance tests before production code. For bulk work, finish all parts
before running the combined checks. Run `npm run test` first, then `npm run build`
last. Record skipped checks and their actual reason. The shared workflow
describes the general sequencing and artifact cleanup rules.

`npm run format` formats the whole repository. Review its diff before keeping
the result, and do not run it as a narrow-file formatter.

## Build data and persistent state

The static build reads article data from WPGraphQL and products from the
WooCommerce Store API when those services are reachable. The project includes
local snapshots so a build can continue when WordPress is unavailable. A build
that uses snapshots verifies local type-checking and static generation; it does
not verify live API connectivity or freshness. Use
`node scripts/content-snapshot.mjs` when intentionally refreshing the content
snapshots after confirming the source data is reachable.

When `DATA_SERVICE_ADDR` is set, the build obtains source, post, and product
snapshots from the Data Service. Without it, local project files are used. The
default Data Service cache is `.data-service`; see
[`data-service.md`](data-service.md) for its inputs and configuration. Do not
remove that cache, shared dependency caches, or data used by another process as
routine task cleanup. Remove only temporary artifacts created for the current
task after confirming nothing still uses them. Treat generated outputs such as
`dist/` and `.astro/` the same way when a preview, deployment, or later check may
still consume them.

## CI and production deployment

GitHub CI uses Node 24 and `npm ci`. On pushes to `main` it runs lint and tests;
on pull requests to `main` it also builds the static site. The pull request
build probes WordPress connectivity and retries the build because it uses
remote content.

The `Build and Deploy SSG Site` workflow runs on the hourly schedule, the
`wp-publish` repository dispatch, manual `workflow_dispatch`, and pushes of
`v*` tags. It runs lint, tests, and the static build, then syncs `dist/` to the
production FTP destination. A `v*` tag also creates a ZIP archive and GitHub
Release. Do not create a release tag, manually dispatch this workflow, send a
deployment event, or change deployment configuration unless the task explicitly
calls for that production action. Keep FTP credentials and WordPress
application passwords in their configured secret or environment stores; never
commit them or put passwords in command arguments.

The WordPress order endpoint creates real WooCommerce orders. Treat direct
production requests and live WordPress edits as production changes and perform
them only when the task explicitly requests them. A local static build does not
exercise the live order path.

## Commits

Commit each change in a small, focused commit. The pre-commit hook runs
`npm run lint` and `scripts/version.mjs hook`, which bumps the patch version
unless the staged change already updates it. The commit-message hook checks
the project's accepted prefixes and scopes; see
[`commit-convention.json`](../commit-convention.json).
