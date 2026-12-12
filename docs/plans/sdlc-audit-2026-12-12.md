# HELL-21 SDLC audit — 2026-12-12

## Acceptance criteria applied

HELL-21 defined these criteria before implementation; this audit translates them
into checks that can be verified against the repository:

- Project guidance and linked files resolve to real project or shared-workspace files.
- Documented runtime, npm scripts, test/build order, and CI triggers match the repository.
- Hellorobot's Astro/Node build rules reuse the shared workflow without prescribing a Rust build.
- Production writes, service credentials, snapshots, and reusable caches retain their project constraints.
- Report actual checks and identify any live integrations that were not exercised.

## Findings and resolutions

- The project has a root `AGENTS.md`; no project `SOUL.md` or nested `.agents` instructions were present. The shared `C:\repos\AGENTS.md` and its development-workflow reference apply to this project, so the project guide now links to them.
- README listed Vitest 3, while `package.json` and the lockfile use Vitest 5. It also advertised `npm run fetch:candidates` and `npm run extract:article`, which are not package scripts, and described a removed `.opencode` mount. The README now identifies Node 24+, links the actual development guide, and names the shared skills and local article scripts accurately.
- The root project guide named `astro.config.ts`; the actual config is `astro.config.mjs`. `tsconfig.node.json` also included the nonexistent `.ts` path. Both references now match the repository.
- Project command definitions were checked against `package.json`: `build` runs `tsc -b` before the SSG build; `test` runs Vitest and then the two Node test files; Biome owns linting and formatting.
- The shared workflow's Rust-specific build step does not apply because Hellorobot has no Rust application. For bulk project changes, the local guide preserves the common end gate and runs the integrated test suite before `npm run build` as the final build check.
- CI runs lint and tests on pushes to `main`, and adds the static build for pull requests. The SSG workflow deploys on its hourly schedule, `wp-publish` repository dispatch, manual dispatch, and `v*` tag pushes. Those production triggers and real WordPress order/post operations are called out as explicit production actions.
- Local snapshots let an offline build complete but do not prove live WPGraphQL or Store API reachability or data freshness. The default `.data-service` cache and other shared state are documented as persistent.

## Changed rules and files

- `AGENTS.md`: linked common and project workflow guidance, corrected config path and PowerShell fences, and retained the article pipeline as the local authority.
- `docs/development.md`: recorded the actual commands, acceptance/test/build sequence, data/cache boundaries, CI/deploy triggers, and commit hooks.
- `README.md`: corrected the runtime/test versions and article workflow references.
- `tsconfig.node.json`: corrected the Astro config include to `.mjs`.

## Verification

Checks run after the documentation/configuration edits:

- `git diff --check`: passed.
- Markdown link audit across `README.md`, `AGENTS.md`, and `docs/development.md`: all local links resolve.
- npm script audit across those guides: every documented `npm run` command exists in `package.json`.
- `npm run lint`: passed; Biome reported one existing informational deprecation for `linter.rules.recommended` in `biome.json`.
- `npm run test`: passed on Node 24.22.3 — 20 Vitest files / 175 tests and 6 Node tests passed. The sandbox-only attempt stopped before test startup with `spawn EPERM`; the retry with the required Windows child-process permission passed.
- `npm run build`: passed on Node 24.22.3; TypeScript checked and Astro built 343 pages using the checked-in snapshots. WPGraphQL and Store API requests were unavailable (`ECONNREFUSED 127.0.0.1:9`), so live service reachability and data freshness were not verified.

No FTP deployment, release tag, WordPress write, or production order request was part of this audit.
