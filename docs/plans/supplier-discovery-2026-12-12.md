# Supplier discovery, 2026-12-12

## Decision

Use NERA's public Hiwonder listings as the first pilot supplier and import offers by manual URL/CSV snapshots. Do not build an AliExpress integration for the pilot. No public NERA product API or feed was found; the visible listings work without sign-in, CAPTCHA, or browser automation. The public seller article number is the import key. Recheck price and availability before each snapshot because NERA says its listed price and product details can change.

AliExpress has an official API path, but the currently reachable legacy Affiliate API documentation is marked deprecated. The current Open Platform application and access terms need an approved app and credentials; the required read and shipping operations for our account and Russia were not verified. There are no credentials in the project, and none were requested or stored. Revisit only after owner-provided access and a successful product, variant, stock, price, and Russia-shipping query.

## Candidate matrix

Checked 2026-12-12. Moscow is the concrete Russian delivery destination for this comparison because NERA publishes a Moscow tariff. The product pages show `Много` (many) but do not disclose a numeric quantity or the warehouse. Each offer is a single fixed listing: use NERA's article number as the import product/variant key; no separate variant selector or variant identifier is shown.

| Source | Product / fixed variant | Product ID / variant key | Price | Stock shown | Delivery to Moscow, Russia | Public API / gaps |
| --- | --- | --- | ---: | --- | --- | --- |
| [NERA Spiderbot, expanded kit](https://neramsc.ru/catalog/robototekhnika-i-konstruktory/hiwonder/konstruktor-spiderbot-hiwonder-dlya-izucheniya-mnogokomponentnykh-robototekhnicheskikh-sistem-rasshi/) | Spiderbot, expanded kit; manufacturer article 789323 | NERA article `129079` / fixed listing `129079` | 161,070 RUB | `Много`; quantity and warehouse not disclosed | Courier in Moscow: 300 RUB, up to 2 days after payment. Pickup: free. | No public product API/feed found. Carrier delivery elsewhere in Russia is available, but its cost and transit ETA require a destination and carrier quote. |
| [NERA JetMax](https://neramsc.ru/catalog/robototekhnika-i-konstruktory/hiwonder/?PAGEN_1=2) | Basic educational manipulator kit with vision; no listing options shown | NERA article `134149` / fixed listing `134149` | 250,000 RUB | `Много`; quantity and warehouse not disclosed | Courier in Moscow: 300 RUB, up to 2 days after payment. Pickup: free. | Same gap: no public product API/feed; regional carrier price and transit ETA are not listed. |
| [NERA Robopes](https://neramsc.ru/catalog/robototekhnika-i-konstruktory/hiwonder/robototekhnichesiky-nabor-robopes-s-kameroy-tekhnicheskogo-zreniya-dlya-izucheniya-mashinnogo-obuche/) | Robopes, base 4 GB kit; no listing options shown | NERA article `134145` / fixed listing `134145` | 197,500 RUB | `Много`; quantity and warehouse not disclosed | Courier in Moscow: 300 RUB, up to 2 days after payment. Pickup: free. | Same gap: no public product API/feed; regional carrier price and transit ETA are not listed. |

NERA says it ships throughout Russia using transport companies, dispatches stocked items on payment day for some carriers, and dispatches prepaid carrier orders within two days. Carrier transport cost is not included in the goods invoice and is paid on receipt. Moscow courier delivery is 300 RUB and takes up to two days after payment. The public page does not give a nationwide carrier transit estimate or a quote for a specified non-Moscow destination. The Russia-wide delivery offer is therefore confirmed, but a national shipping total cannot be fixed without the buyer's destination.

## API and implementation route

- The [official AliExpress API agreement](https://terms.alicdn.com/legal-agreement/terms/suit_bu1_aliexpress/suit_bu1_aliexpress202201220006_10755.html) governs access and may be updated by AliExpress. Public developer material describes app registration and approval; the [legacy Affiliate API docs](https://jaq-doc.alibaba.com/docs/doc.htm?articleId=118193&docType=1&treeId=674) explicitly label that API deprecated. Do not rely on its endpoints for production.
- The official seller-authorization documentation says seller product/order data needs seller authorization: [Alibaba developer authorization guide](https://developer.alibaba.com/docs/doc.htm?articleId=120687&docType=1&treeId=727). No AliExpress account, app approval, App Key/Secret, affiliate tracking ID, seller authorization, or live API call is available in this repository context.
- Fallback for this pilot: an operator records the supplier URL, article number, fixed variant label, RUB price, displayed stock text, delivery quote and check time in a CSV snapshot. No account or anti-bot interaction is needed for NERA's visible listings. Keep credentials out of the repo and TaskCraft; do not scrape login-only pages or automate CAPTCHA.
- Do not use the [unofficial AliExpress TypeScript SDK](https://github.com/moh3a/ae_sdk) as the Rust adapter. Its source contains affiliate and dropshipping clients, but it is TypeScript. It is MIT-licensed, has 56 commits and 71 stars/10 forks, and the repository topic lists its last update as 2025-03-30. Its visible Vitest file only checks that two clients expose methods; it does not establish API correctness. It can inform field names only after checking against current official docs. No Rust candidate with a verifiable license and tests was found.

## Source notes

- NERA product pages identify the three article numbers, list prices in RUB, show `Много`, and identify NERA as an authorized Hiwonder dealer.
- [NERA delivery terms](https://neramsc.ru/help/delivery/) and [payment terms](https://neramsc.ru/help/payment/) establish the Moscow tariff, dispatch terms, Russia-wide carrier service, and carrier-cost exclusion.
- AliExpress legacy documentation is marked deprecated; current account-specific API access and Russia shipping coverage remain unverified.
- This is a public-page snapshot, not a supplier quote or stock reservation. Recheck at order time.
