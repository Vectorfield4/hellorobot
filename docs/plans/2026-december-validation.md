# Hellorobot: project validation and next-stage decision

Updated: 2026-12-06. Supports TaskCraft HELL-7–HELL-12 and replacement measurement task HELL-14. This is an evidence record; unknowns remain unknown.

## HELL-7 — project profile

- **Stage:** operating robotics news site with a live catalog and inquiry path; demand and repeatable acquisition remain unvalidated.
- **Product:** static Astro site with WordPress/WooCommerce content and catalog integrations.
- **Observed use:** Yandex Metrica counter `hellorobot` (113824202), 2026-09-05 through 2026-12-03, non-robot/full data: 28 visits and 26 users; 3 search visits and 2 returning-user visits; average depth 3.21 pages per visit. These are usage figures, not evidence of demand or willingness to pay.
- **Delivery:** the HELL-5 changes were released as v1.15.0 on 2026-12-04. Successful release status is sufficient; no separate production check is in scope. WooCommerce is accepted as working; WooCommerce and order checks are excluded.
- **Unknown:** decision authority, available hours, capacity, resource requirements, and funding source. Do not infer these from TaskCraft membership.

## HELL-8 — interviews removed from scope

Reader and buyer interviews are removed from the plan. No interviews were conducted, and no user demand, payer, or willingness to pay is validated. Metrica analytics describe site use only. The previous interview guide is a historical artifact, not an active task.

## HELL-9 — funding decision

No funding request or expense is planned. Planned spend is **0 RUB**. Do not estimate or schedule costs until there is an evidenced need, a justified amount, and an identified funding source. Unknown resources remain marked unknown; this decision does not imply funding has been secured.

## HELL-10 — funding materials

No funding conversation or proposal is active. The available usage baseline and catalog do not establish demand, revenue, or readiness to pay. Reopen this item only if a justified cost and funding source are identified.

## HELL-11 — acquisition and use measurement

The planned HELL-11 TaskCraft issue is missing from the project. Its measurement work is tracked in replacement issue HELL-14, created 2026-12-06 and linked as a blocker for HELL-12. The metric specification below remains the accepted scope.

The candidate hypothesis is that the Agile ONE SN SEO changes improve qualified organic discovery. Baseline: 3 non-robot search visits in the 90-day period ending 2026-12-03. This is a weak signal, not proof of channel fit.

The standard release v1.15.0 completed and was pushed on **2026-12-04**. The 28-day measurement window starts on that release date and runs without a separate production check. Use counter 113824202, filter `ym:s:isRobot=='No'`, full accuracy, and last-significant attribution. Preselected measures: search visits, landing pages, aggregate page depth, and returning-user sessions. Treat page depth as an aggregate first-action proxy, not evidence that an individual returned.

Read out after 28 full days, earliest **2027-01-01**. Operational decision threshold: at least 10 search visits, aggregate depth of at least 2 pages per visit, and at least 1 returning-user session. This low-volume threshold guides the next SEO action; it is not statistical proof. Record continue/change/stop and the absolute counts.

## HELL-12 — next SDLC cycle

**Hypothesis:** the reviewed Agile ONE SN SEO changes improve qualified organic discovery without reducing article usefulness.

- **Start:** 2026-12-04, the successful release date.
- **Observation:** 28 full days using the HELL-14 non-robot filter and preselected measures; earliest readout 2027-01-01.
- **Spend:** 0 RUB. Do not add expenses without a justified calculation and funding source.
- **Decision:** record continue, change, or stop after the window. No separate site check is required.
- **Owner/capacity:** unknown; do not invent an assignment or estimate.

## Analytics evidence and limits

Source: read-only Yandex Metrica counter 113824202 (`hellorobot`, hellorobot.ru). The baseline covers complete dates through 2026-12-03, timezone +03:00, `ym:s:isRobot=='No'`, full accuracy, and last-significant attribution. Visits by source: 24 direct, 3 search-engine, 1 internal. Users across source rows are not additive. Analytics are descriptive and do not establish demand or willingness to pay.

## Decision log

- 2026-12-04: remove reader/buyer interviews and WooCommerce/order checks from active scope; keep unknown resources explicit; maintain planned spend at 0 RUB without an evidenced cost and funding source.
- 2026-12-04: v1.15.0 release succeeded and was pushed on `main`; this release status starts the HELL-11/12 28-day measurement window. No separate production check.
- 2026-12-06: TaskCraft search confirmed that HELL-11 is absent. Created HELL-14 with the approved measurement window, filter, metrics and decision threshold, set it in progress, and linked it to block HELL-12 until the January readout.
