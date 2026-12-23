# NERA manual price import

This local CLI normalizes a retained NERA CSV snapshot into an array of
MarketDS supplier-price-observation v1 documents. Each payload matches the
approved observation contract; the tool does not write to Data Service.

The input is a local CSV file or stdin. The command makes no HTTP requests and
uses no browser automation. It accepts public `https://neramsc.ru/` product URLs
only and never calls AliExpress. Source text, currency labels, decimal precision,
and source timestamps are preserved. `fetched_at` is converted to UTC with a
`Z` suffix; an unavailable source timestamp stays `null`.

## CSV format

Headers must match exactly:

```text
provider_id,product_id,variant_id,source_price_amount,source_price_currency,shipping_amount,shipping_currency,shipping_status,destination,availability_status,availability_source_text,delivery_estimate,source_uri,source_observed_at,fetched_at,raw_snapshot_ref,source_status
```

`provider_id` must be `nera`. Use `unknown` for a missing variant, unknown
shipping fields, unknown destination, delivery text, or source observation time.
Destination uses `country[-region[-postal_code]]`, with each component supplied
explicitly. `source_status` must be `ok`. Any blocked, malformed, incomplete,
or ambiguous row rejects the entire batch and writes no JSON.

`raw_snapshot_ref` must be `sha256:` followed by 64 lowercase hex digits. Keep
the referenced raw supplier snapshot separately in the approved snapshot store;
this CLI only records the immutable reference. Do not invent a reference for a
source file that was not retained.

## Output

Each array element has `schema_version: 1` and a `payload` with the exact v1
contract fields. Amounts are decimal strings, currencies keep their source
labels, and unknown values use `null` where the contract requires it. Delivery
wording is retained in `delivery_estimate.source_text`; dates remain `null`
unless the source explicitly provides them.

Persistence, versioning, and publisher/reader authorization are separate
integration work. This CLI does not claim that a Data Service write succeeded.

## Local checks

```powershell
cargo test --offline
cargo build --offline
```

Tests use anonymized local fixtures and never make network requests.