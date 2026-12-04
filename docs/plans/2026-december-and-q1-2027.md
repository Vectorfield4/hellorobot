# Hellorobot: December 2026 and Q1 2027 delivery plan

Updated: 2026-12-04. Task source: TaskCraft epic HELL-1 and children HELL-2–HELL-6, plus project-level HELL-7–HELL-12.

## December 2026

| Window | Work | TaskCraft | Evidence to close |
|---|---|---|---|
| Dec 4–11 | Complete regional Asia lane support; verify source list and run country feeds for IN, MY, SG, TW, TH, ID, PH, IL and TR. Triage with publisher URL resolution and archive dedupe. | HELL-4 | Regional candidates and run metadata; source checklist updated; no Google News URL used as an article source. |
| Dec 4–18 | No WooCommerce or order checks; the existing integration is accepted as working. | HELL-6 | Closed by scope decision; no new production claim. |
| Dec 14–23 | Advance CIS and BRICS queues: verify current local stories, add only publisher-backed drafts that pass freshness, dedupe and body-quality gates; retain unsupported countries on watchlists. | HELL-2, HELL-3 | Source-backed candidates/drafts; each plan checklist reflects actual feed and archive evidence. |
| Dec 4 | Agile ONE SN SEO changes released through the standard release as v1.15.0. Successful release status is sufficient; no production check. | HELL-5 | Release pushed; date: 2026-12-04. |
| By Dec 18 | Update the project passport from available evidence and mark unknown resources. Keep planned spend and funding at 0 RUB until justified costs and a funding source exist. Remove reader and buyer interviews from scope; analytics does not establish demand or willingness to pay. | HELL-7–HELL-10 | Updated passport and explicit unknowns; no interview plan or unsupported demand/funding claims. |
| From 2026-12-04; read out after 28 full days | Measure organic search in Metrica with the non-robot filter, preselected metrics and last-significant attribution. Record continue/change/stop. | HELL-11, HELL-12 | Window starts on release date 2026-12-04; earliest readout 2027-01-01; no separate site check. |
| Dec 28–31 | Review December outcomes, unresolved prerequisites and Q1 capacity; refresh issue scope and dates. | HELL-1 | This plan and TaskCraft issues agree; blockers have an owner and next action. |

The December content target is evidence-led rather than quota-led. No article is created from an aggregator URL, a stale claim, or a body that fails the documented quality gate. Publishing and production changes require the project's normal release/WordPress workflow.

## Q1 2027 (January–March)

### January — make coverage repeatable

- Run the Asia country lane separately from the Japanese/Chinese language lane; keep each run capped and inspect its retry metadata.
- Use `scripts/asia-lane.mjs`'s existing selectors for both runs: the default `ja`/`zh` language pool comes from `scripts/sources.json`, while country runs require explicit country codes from `scripts/sources-regional.json`. Keep separate date-stamped candidate and retry metadata for each run.

```bash
# Japanese / Chinese publisher lane
node scripts/asia-lane.mjs --sources scripts/sources.json --date 2027-01-05 --cap 60
# Country-scoped Asia lane
node scripts/asia-lane.mjs --sources scripts/sources-regional.json --countries IN,MY,SG,TW,TH,ID,PH,IL,TR --date 2027-01-05 --cap 60
```
- Add stable publisher feeds only after a live probe and a relevance check; leave blocked or low-yield sources on a watchlist.
- Publish qualifying local stories for the coverage gaps in India, Malaysia, Singapore, Taiwan and Israel when evidence exists.
- Continue treating WooCommerce as working; WooCommerce and order checks remain out of scope.
- Keep reader and buyer interviews out of scope. Treat analytics as usage data, not evidence of demand or willingness to pay.
- Start HELL-11/12 measurement from the successful HELL-5 release date; successful release status is sufficient, with no separate production check. The 28-day non-robot Metrica window is running from 2026-12-04; read it after 28 full days, earliest 2027-01-01.
- Leave decision authority, hours, capacity and resource needs marked unknown. Do not request funding or plan costs without a justified expense and identified funding source; planned spend remains 0 RUB.

### February — deepen local reporting

- Prioritize industrial deployments, measured pilots and research with named institutions across CIS, BRICS and Asia.
- Recheck duplicates against the local article archive before drafting; use original publisher URLs and corroboration where the source is short.
- Revisit low-yield country feeds and update source weights only from completed-run yield evidence.
- Apply the validated SEO changes to other pages only when a page-specific audit supports them.
- Review the completed non-robot Metrica window and record continue/change/stop for the SEO hypothesis; do not use interviews or analytics as demand validation.
- Keep spending and funding requests at 0 RUB unless a justified cost and funding source are established.

### March — measure and set the next plan

- Recalculate regional article coverage from the archive and document the denominator and date range.
- Close only the country and source checklist items supported by current evidence; keep story-dependent items open when no qualifying story appeared.
- WooCommerce checks remain excluded.
- Review performance and quality gates, then prepare the Q2 queue from measured source yield and unresolved coverage gaps.
- Reconcile customer discovery, acquisition, production orders and project capacity into the next-stage decision; do not infer revenue or demand from catalog size or page visits alone.

## Shared acceptance gates

- Check duplicates against the local article archive by event, not URL.
- Use a publisher or primary-source URL. Google News is discovery only.
- Confirm the article date on the story page; require at least 300 words or independent corroboration.
- Prefer a verifiable deployment or new capability over a product announcement; preserve the project's exclusions and tag vocabulary.
- Do not schedule WooCommerce or order checks. Never record credentials in plans or TaskCraft.

## Current state and limits

- `scripts/asia-lane.mjs` supports country selection, and `scripts/sources-regional.json` holds country-scoped Google News discovery feeds. Invoke with `node scripts/asia-lane.mjs --sources scripts/sources-regional.json --countries IN,MY` (change the codes as needed).
- Dec 4 regional runs completed: Asia's first run returned 563 items; a separate same-day rerun returned 573, with 60 retained and no retries. Triage clustered 58 stories. BRICS returned 566 candidates, 60 triaged to 47 stories; CIS returned 696, with 60 triaged to 57 story clusters. The Asia runs surfaced Indonesian hospital and Malaysia leads; CIS's initial run had no fresh regional story ready to draft. These baseline runs do not replace the scheduled follow-up checks. Reports: `docs/research/asia-lane-2026-12-04.md`, `docs/research/brics-lane-2026-12-04.md`, `docs/research/cis-lane-2026-12-04.md`.
- A separate Dec 4 Malaysia report identified Chin Hin Group Property's operating robot-elevator integration at Menara Chin Hin. The local archive check found no matching story and a local draft is saved for editorial review. See `docs/research/asia-lane-2026-12-04.md`.
- CIS follow-up validated the Moldpres Russian RSS through the project fetcher (11 candidates on Dec 3, no robotics story) and added it to `scripts/sources.json` at low weight; Moldova remains a low-priority source pending evidence of relevant yield.
- CIS primary-source follow-up found the Uzbekistan Ministry of Economy and Finance report on Eco Drip Lux's operating KUKA welding line (published Dec 2). The 20-to-70 systems/day increase is attributed to the ministry; local archive dedupe passed and one draft is tracked in the CIS queue. Uzbekistan is also listed as a BRICS partner without duplicating the draft.
- Belarus discovery surfaced BELTA's Nov 29 report about Horizont's robotized computer plant and a stated 20% productivity increase. BELTA explicitly attributes the claim to an STV broadcast; its short text matches the KV.by repost, and the STV link resolves only to the homepage. The local archive has no event match, but neither an accessible primary story of at least 300 words nor independent confirmation was found. It stays in observation with no draft.
- Singapore's focused Dec 4 follow-up found no article-grade story: its fresh official embodied-AI result is a simulation leaderboard, while the other primary releases are outside the seven-day window. Research pack and decision: `docs/research/asia-singapore-2026-12-04.json` and `docs/research/asia-lane-2026-12-04.md`.
- Taiwan's Dec 4 follow-up found no article-grade deployment: ASUS describes an expo simulation; the other local hospital-robot report is sponsored and could not be extracted cleanly. Evidence: `docs/research/asia-taiwan-2026-12-04.json` and `docs/research/asia-lane-2026-12-04.md`.
- India follow-up verified the Mehta Family Foundation's Nov 24 plan with 5,000 Robotics/Physical AI and 1,000 Space Technology places over 8–10 years, with first cohorts expected in 2027; Indian Express and India Today corroborate the plan and note institute allocations remain unsettled. It is not a live deployment or open-seat count. Local archive review found no matching published story; no draft was started because the item is a plan rather than an operating deployment. Details are in `docs/plans/coverage-asia.md` and `docs/plans/coverage-brics.md`.
- Russia follow-up verified the Technonicol primary page dated Dec 3 and the Moscow Region ministry page dated Dec 1: a robotic warehouse with driverless forklifts started moving finished goods at the plant in Serpukhov. These two pages confirm the launch. The local archive has no event match. The draft distinguishes the reported live operation from the company's future targets and estimates; no post-launch performance result is reported. The same draft is listed once across CIS and BRICS queues.
- Russia follow-up, Dec 1: the Skolkovo Foundation's retail innovation ranking reports that Magnit is testing comprehensive robotics at its Kolomna distribution center, with more than 500 robots. Magnit's 2025 annual report gives the project area (15,500 m²), storage capacity (15,000 pallet positions), process zones and a company-reported twofold productivity increase. Archive dedupe passed; a Russian draft records the increase as company-reported and does not claim that full launch is complete. The official Skolkovo newsroom is useful for manual discovery, but its HTML list fetch failed in the project fetcher on Dec 4, so it was not added to `scripts/sources.json`.
- Source follow-up tested the Moscow Region ministry's RSS and HTML news index with the project news-fetcher on Dec 4; both yielded zero candidates, so neither was added to the source config. The ministry's individual dated pages remain usable for manual discovery and verification.
- India follow-up recorded an NSE disclosure dated Dec 2: Patil Automation subsidiary MII Robotics received a ₹9.40 crore order for robotic lines including artillery-shell nub welding, with delivery due by March 2027. The buyer remains unnamed in the filing, and this is an order rather than a live deployment or measured pilot, so it remains on the BRICS watchlist with no draft.
- Brazil Q1 research watchlist: the Amazonas official gazette published the Oct 21 UEA–AMZ AI Robotics agreement for Lab Avancus, covering research, development, experimentation and validation of educational humanoid and quadruped robots. Exame (Nov 19, founder interview) and O Convergente (Dec 3) separately report the planned US$2.5m AMZ S1 factory and first 50 units targeted for July 2027; Exame says the leased site still awaits a municipal permit for adaptation. The local archive has no match. These sources establish a named R&D partnership and plans, not a completed study, operating factory or measured pilot. Check the lab's January opening and published activity/results in February before considering a draft.
- Brazil Dec 4 follow-up: CNI's release reports 43 B+P Smart Factory proposals, R$21.4 million and 720 planned technology validations; highlights are broad AI/vision, training and emissions/gas-scrubbing projects, without named partners, pilot plants or a robotics-specific implementation. The official call page still schedules second-period results for Dec 7, while the Dec 4 release says they were announced Dec 4. Keep as an observation, no draft; recheck the official list after Dec 7 and proceed only if it names a relevant robotics project and pilot organization.
- Brazil Dec 4 follow-up: BP published a detailed primary report on the Nov 17 fully robotic liver transplant using a deceased-donor organ. The 71-year-old patient was discharged nine days after surgery. The local archive has no match; draft `articles/brazil-robotic-liver-transplant-deceased-donor.ru.md` reports the hospital's account, does not identify an unreported robot model, and does not present potential advantages as measured outcomes.
- Brazil Dec 4 follow-up: a Dec 3 Portal Varejo article quotes Aliança Metalúrgica's operations director about the company's first factory cobot, its task moving parts between workstations, and expected effects. The local archive has no match; draft `articles/alianca-metalurgica-first-factory-cobot.ru.md` attributes claims and leaves savings as expectations, not measured outcomes.
- Türkiye Dec 4 follow-up: Haberler, carrying an İHA report, records the 100th robotic operation at MCBÜ Hafsa Sultan Hospital about eight months after launch, across four specialties. A local archive search found no match; draft `articles/turkey-hafsa-sultan-100-robotic-operations.ru.md` reports the count without inferring clinical superiority. İHA's XML/RSS distribution is subscriber-facing, so no inaccessible feed was added to the source catalog.
- Philippines follow-up verified a Dec 3 DOST-PCHRD policy brief on the LISA hospital logistics robot. Its 98% / 95% measures are simulated scenarios and the authors recommend controlled pilots; the brief does not establish routine hospital performance. The local archive contains no matching story; no draft was started because the figures are simulated and the brief recommends controlled pilots. See `docs/plans/coverage-asia.md`.
- Indonesia follow-up from the Dec 4 regional lane found official confirmation that the da Vinci 5 system was installed at Harapan Kita: the Ministry of Health calls it the first installation of this model in Southeast Asia, and the Cabinet Secretariat confirms its use in the new building. Archive dedupe passed; a draft records the installation without claiming procedures have already been performed on this model.
- Thailand follow-up found a Nov 29 DEEP Robotics company release reporting daily X30 inspections at 200 checkpoints in a Nestlé factory in Rayong. Treat deployment and claimed labor-time reduction as company-reported; no Nestlé confirmation or measured outcome was found. Local archive review found no matching story. Türkiye's Nov 23 ministry grant call is a policy announcement rather than a deployment. Details and sources are in `docs/plans/coverage-asia.md`.
- Israel follow-up found no fresh deployment within the seven-day window: the newest Sheba/Ottonomy source is dated Nov 17. Corrected the local draft's frontmatter to the source date and excluded it from December freshness coverage; no newer qualifying source was found on Dec 4.
- `docs/plans/coverage-cis.md`, `coverage-brics.md`, `coverage-asia.md`, `seo/yoast.md` and `woocommerce.md` remain the detailed checklists and acceptance sources.
- HELL-7–HELL-12 validation evidence and decision gates are recorded in `docs/plans/2026-december-validation.md`; the former interview guide is retained only as a historical artifact and is out of scope. Metrica's 90-day non-robot baseline (2026-09-05–2026-12-03) is 28 visits / 26 users, including 3 search visits and 2 returning-user visits; this is usage data, not evidence of demand or willingness to pay. Reader and buyer interviews are out of scope. Project authority and capacity remain unknown; planned spend is 0 RUB, with no funding request until a justified expense and source exist. TaskCraft marks HELL-7–HELL-10 Done by scope decision; HELL-11/12 remain in progress. HELL-11/12 measurement starts from HELL-5 successful release date and does not require a separate production check.
- HELL-5: the 52.9% long-sentence fingerprint matched published post 371, Agile ONE SN (inferred from the local WordPress snapshot). WordPress confirms the updated article, excerpt, SEO title and description. Before release, the public route was recorded as serving the old build; no post-release production check was performed. A local Node 24 production build succeeds (399 pages) and includes the revised copy, links and metadata. `.github/workflows/ssg.yaml` performs scheduled/manual FTP deployment. The standard release v1.15.0 completed and was pushed on main on 2026-12-04; its success status is accepted without a separate production check. This starts the 28-day non-robot Metrica window; earliest readout is 2027-01-01. Yoast's post SEO data ability exposes the focus keyphrase read-only; updated analysis scores remain unverified. Yoast documents `_yoast_wpseo_focuskw` through WordPress post meta from Yoast SEO 29.0; check site version and REST support before retrying. See `docs/plans/seo/yoast.md`.
- HELL-6 is closed by scope decision: WooCommerce is accepted as working and checks of WooCommerce, products and orders are excluded. Existing implementation notes remain in `docs/plans/woocommerce.md`; they are not active acceptance work.
