# Hellorobot: project validation and next-stage decision

Updated: 2026-12-04. Supports TaskCraft HELL-7–HELL-12. This is an evidence record and proposed work plan; unknowns are left open rather than treated as decisions.

## HELL-7 — project profile

- **Stage:** operating robotics news site with a live robot catalog and inquiry flow; product demand and sustainable acquisition are not validated.
- **Product:** static Astro site; articles sourced from RSS/Atom/HN; WordPress and WooCommerce provide article/product data and order creation. Production has no Node runtime. See `README.md` and `docs/plans/woocommerce.md`.
- **Demo:** https://hellorobot.ru/ and https://hellorobot.ru/robots . Both pages loaded in a live browser check on 2026-12-04. WordPress commerce health endpoint was HTTP 200 on 2026-12-04; live catalog contained 42 published products with zero RUB prices. The order and email flow still lacks a controlled production order.
- **Observed use:** Yandex Metrica counter `hellorobot` (113824202), 2026-09-05 through 2026-12-03, non-robot sessions, full data: 28 visits and 26 users; 24 direct, 3 search-engine, 1 internal visits. There were 26 new-user visits and 2 returning-user visits. Overall average depth was 3.21 pages per visit. These counts are too small to establish product-market fit or a reliable growth trend.
- **Delivery state:** HELL-2–6 remain in progress. Coverage has baseline research; SEO deployment and live verification remain; production WooCommerce acceptance remains incomplete. The December/Q1 schedule is in `docs/plans/2026-december-and-q1-2027.md`.
- **TaskCraft:** HELL-1 has five children (HELL-2–HELL-6), all In progress and 0 Done. HELL-7–HELL-12 are six separate project-level issues, all In progress as of 2026-12-04; their preparation artifacts are in this report and the linked interview guide.
- **Decision owner, available hours, cash budget and financing source:** not verified. TaskCraft lists Filipp as project lead/member, which does not establish delegated decision authority or capacity.
- **Evidence needed next:** owner confirms decision authority and weekly capacity; analytics reviewed again after a complete measurement window; deployment and order checks recorded against production.

## HELL-8 — user need and payer

### Current evidence

The proposed audience is readers of robotics news. The available analytics show small-scale use, not what readers need, whether the articles solve a problem, or whether anyone would pay. The WooCommerce catalog and inquiry form demonstrate an implemented commerce path, not buyer demand. No interviews, purchase records, conversion evidence or pilot results were supplied in the project materials reviewed on Dec 4.

### Validation protocol

Interview 5 readers who found robotics news in the last month and 3 people who specify, procure or integrate robots. Ask about their most recent real task, how they found and verified information, time/cost of the current workaround, what they did next, who owns the budget, and what evidence would justify paying. Do not pitch Hellorobot before recording the current workflow. Record anonymized notes and consent; do not collect contact details in this report.

**Pass signal:** at least 3 of 5 readers independently describe the same recurring information problem and can name a current workaround; at least 2 of 3 professional participants identify a concrete procurement/research use case and a plausible budget owner. This is a screening threshold, not proof of market size. If missed, revise the audience/problem before funding or feature expansion.

**Status:** not run. Interview access and consent are required; do not present this as completed research.

Interview script, anonymized note sheet and separate reader/buyer scoring rules are ready in `docs/plans/hellorobot-interview-guide.md`.

## HELL-9 — funding decision

**Recommendation from current evidence:** do not make an external fundraising or grant request yet. The user problem and payer are unvalidated, analytics volume is low, and the production order workflow is not fully accepted. Use existing infrastructure for a bounded validation step first; do not buy traffic or promise a funded roadmap.

| Field | Current decision/evidence |
|---|---|
| Primary route | In-kind validation using the existing site and analytics; revisit paid pilot/revenue only after HELL-8 identifies a budget owner and a costly problem. |
| Recipient / payer | Not yet identified; HELL-8 must establish this. |
| External cash request | 0 RUB proposed at this stage; this is a recommendation, not an approved budget. |
| Next measurable result | Complete the reader/procurement interviews, choose one segment/problem, and produce a production-verified acquisition and order baseline. |
| Cost estimate | Cannot be priced responsibly until an owner supplies available hours and the desired validation scope. Direct spend should remain 0 RUB unless explicitly approved. |
| Funding condition | Reconsider a paid pilot only when a named buyer confirms the problem, decision process, budget range and success criterion. |

## HELL-10 — funding conversation brief

### Hellorobot: evidence before expansion

Hellorobot publishes robotics industry news and provides a searchable robot catalog with a no-payment inquiry flow. The site and commerce integration are operating, but demand is still an open question. From Sep 5 to Dec 3, 2026, its analytics recorded 28 non-bot visits and 26 users; 3 visits came from search, while 2 visits were classified as returning-user sessions. No validated customer interviews, paid orders, or revenue baseline are currently documented. The catalog had 42 published products at zero RUB in the Store API on Dec 4; prices are quoted by a manager, and a controlled order has not yet been verified.

**Current ask:** no external funding request. First validate one reader or procurement problem, identify the payer, and verify the live order path. The eventual pilot proposal should name one buyer, a fixed scope, a success measure, price and delivery date. The amount, market size and team capacity remain unsubstantiated and are intentionally omitted.

**Evidence still needed for a funder:** interview notes with consent, a named buyer or pilot sponsor, verified production order/email, an analytics window with enough users to interpret, owner/capacity, and a costed pilot scope.

## HELL-11 — acquisition and use measurement

**Candidate channel:** organic search, because it is the only observed non-direct acquisition source in the current counter. It produced 3 non-bot visits in the 90-day baseline, so this is a weak signal, not a proven channel. The Oct 9–Nov 5 vs Nov 6–Dec 3 comparison was 7 vs 21 non-bot visits (6 vs 21 users); absolute volume remains too low for a growth conclusion.

**Proposed test:** after the Agile ONE SN SEO changes are actually deployed and the public route is verified, observe the following 28 complete days. Keep the counter's non-robot filter and last-significant attribution. Record search visits, landing pages, page depth, and visits classified as returning-user sessions; annotate the deployment date. A visit with at least two pages is the first-action proxy. Page depth is aggregate engagement, not proof that a particular reader returned. A live browser check on 2026-12-04 confirmed the route loads, but the public page still has the old body and no meta description, so the test has not started.

**Decision threshold:** at least 10 non-bot search visits, aggregate depth of at least 2 pages per visit, and at least 1 returning-user session in the 28-day window. Meeting it justifies another SEO iteration; missing it means inspect indexing, rendering and query fit before adding spend. This is a low-volume operational threshold, not statistical proof. The test clock has not started because the new page is not live.

## HELL-12 — next SDLC cycle

**Hypothesis:** publishing the already-reviewed Agile ONE SN page changes will improve qualified organic discovery without reducing article usefulness.

| Control | Proposed value |
|---|---|
| Owner | Unassigned; project decision owner must accept responsibility before start. |
| Start condition | Current changes are merged/deployed through the project workflow; public article body, title, description and links are verified. |
| Baseline | Dec 4 snapshot above; 3 search visits over the prior 90 days. |
| Observation | 28 complete days after verified deployment, using the HELL-11 measures and bot filter. |
| Success | At least 10 non-bot search visits, aggregate page depth ≥2, and at least 1 returning-user session; also no broken route, stale body or misleading metadata. |
| Spend limit | 0 RUB direct spend proposed. Internal hours are not estimated because capacity is unknown. |
| Decision | Continue SEO work only if the page is live and evidence supports discovery; otherwise fix deployment/indexing or revise the hypothesis. Do not infer success from partial data. |

**Status:** designed, not started. The release dependency and an accountable owner are still open.

## Analytics evidence and limits

Source: read-only Yandex Metrica counter 113824202 (`hellorobot`, hellorobot.ru). All reports above used complete dates ending 2026-12-03, timezone +03:00, `ym:s:isRobot=='No'`, full (unsampled) accuracy and last-significant attribution where applicable. In the 90-day source breakdown, visits were 24 direct, 3 search-engine and 1 internal. Users across source rows are not additive. The counter has three auto-goals for contact/form behavior; this plan does not treat them as validated purchase goals. No personal visitor data was exported.

## Decision log

- 2026-12-04: choose evidence collection and production verification before fundraising or paid acquisition. Reason: small analytics baseline, no validated payer, unverified production order workflow.
- Revisit after HELL-8 interviews and the HELL-11 post-deployment observation window; record the actual owner, available time and any approved budget before scheduling delivery.
