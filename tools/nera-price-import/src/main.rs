use chrono::{DateTime, FixedOffset, SecondsFormat, Utc};
use csv::{ReaderBuilder, StringRecord};
use serde_json::{Value, json};
use std::collections::HashSet;
use std::env;
use std::fs;
use std::io::{self, Read, Write};
use std::process::ExitCode;

const HEADERS: [&str; 17] = [
    "provider_id",
    "product_id",
    "variant_id",
    "source_price_amount",
    "source_price_currency",
    "shipping_amount",
    "shipping_currency",
    "shipping_status",
    "destination",
    "availability_status",
    "availability_source_text",
    "delivery_estimate",
    "source_uri",
    "source_observed_at",
    "fetched_at",
    "raw_snapshot_ref",
    "source_status",
];

fn main() -> ExitCode {
    match run() {
        Ok(()) => ExitCode::SUCCESS,
        Err(error) => {
            eprintln!("nera-price-import: {error}");
            ExitCode::FAILURE
        }
    }
}

fn run() -> Result<(), String> {
    let args: Vec<String> = env::args().skip(1).collect();
    if args.iter().any(|arg| arg == "--help" || arg == "-h") {
        println!(
            "Usage: nera-price-import [CSV_PATH|-]\nReads a retained local NERA CSV snapshot or stdin; performs no network or Data Service calls."
        );
        return Ok(());
    }
    if args.len() > 1 {
        return Err("expected at most one CSV path (or '-' for stdin)".to_owned());
    }

    let bytes = match args.first().map(String::as_str) {
        Some(path) if path != "-" => {
            fs::read(path).map_err(|error| format!("cannot read local CSV: {error}"))?
        }
        _ => {
            let mut input = Vec::new();
            io::stdin()
                .read_to_end(&mut input)
                .map_err(|error| format!("cannot read stdin: {error}"))?;
            input
        }
    };
    let documents = parse_csv(&bytes)?;
    let stdout = io::stdout();
    let mut output = stdout.lock();
    serde_json::to_writer_pretty(&mut output, &documents)
        .map_err(|error| format!("cannot encode JSON: {error}"))?;
    writeln!(output).map_err(|error| format!("cannot finish JSON output: {error}"))?;
    Ok(())
}

fn parse_csv(bytes: &[u8]) -> Result<Vec<Value>, String> {
    let mut reader = ReaderBuilder::new()
        .flexible(false)
        .trim(csv::Trim::None)
        .from_reader(bytes);
    let headers = reader
        .headers()
        .map_err(|error| format!("invalid CSV header: {error}"))?;
    validate_headers(headers)?;

    let mut documents = Vec::new();
    let mut seen = HashSet::new();
    for (index, record) in reader.records().enumerate() {
        let line = index + 2;
        let record = record.map_err(|error| format!("CSV line {line}: {error}"))?;
        let observation = parse_record(&record, line)?;
        let source_identity = observation
            .source_observed_at
            .clone()
            .unwrap_or_else(|| observation.raw_snapshot_ref.clone());
        let key = (
            observation.provider_id.clone(),
            observation.product_id.clone(),
            observation.variant_id.clone(),
            source_identity,
        );
        if !seen.insert(key) {
            return Err(format!(
                "CSV line {line}: duplicate provider/product/variant/source identity is ambiguous"
            ));
        }
        documents.push(observation.to_document());
    }
    if documents.is_empty() {
        return Err("CSV contains no observation rows".to_owned());
    }
    Ok(documents)
}

fn validate_headers(headers: &StringRecord) -> Result<(), String> {
    if headers.len() != HEADERS.len()
        || headers
            .iter()
            .zip(HEADERS)
            .any(|(actual, expected)| actual != expected)
    {
        return Err(format!(
            "CSV headers do not match the exact NERA import format; expected: {}",
            HEADERS.join(",")
        ));
    }
    Ok(())
}

struct Observation {
    provider_id: String,
    product_id: String,
    variant_id: Option<String>,
    price_amount: String,
    price_currency: String,
    shipping_amount: Option<String>,
    shipping_currency: Option<String>,
    destination_country: Option<String>,
    destination_region: Option<String>,
    destination_postal_code: Option<String>,
    availability_status: String,
    availability_source_text: Option<String>,
    delivery_estimate_source_text: Option<String>,
    source_uri: String,
    source_observed_at: Option<String>,
    fetched_at: String,
    raw_snapshot_ref: String,
}

impl Observation {
    fn to_document(&self) -> Value {
        json!({
            "schema_version": 1,
            "payload": {
                "provider_id": self.provider_id,
                "product_id": self.product_id,
                "variant_id": self.variant_id,
                "price": { "amount": self.price_amount, "currency": self.price_currency },
                "shipping": { "amount": self.shipping_amount, "currency": self.shipping_currency },
                "destination": {
                    "country": self.destination_country,
                    "region": self.destination_region,
                    "postal_code": self.destination_postal_code
                },
                "availability": { "status": self.availability_status, "source_text": self.availability_source_text },
                "delivery_estimate": {
                    "source_text": self.delivery_estimate_source_text,
                    "earliest_at": Value::Null,
                    "latest_at": Value::Null
                },
                "source_uri": self.source_uri,
                "source_observed_at": self.source_observed_at,
                "fetched_at": self.fetched_at,
                "raw_snapshot_ref": self.raw_snapshot_ref
            }
        })
    }
}

fn parse_record(record: &StringRecord, line: usize) -> Result<Observation, String> {
    if record.len() != HEADERS.len() {
        return Err(format!(
            "CSV line {line}: expected {} columns, got {}",
            HEADERS.len(),
            record.len()
        ));
    }
    let field = |name: &str| -> Result<&str, String> {
        let index = HEADERS
            .iter()
            .position(|header| *header == name)
            .expect("field names are static");
        record
            .get(index)
            .ok_or_else(|| format!("CSV line {line}: missing {name}"))
    };
    let required = |name: &str| -> Result<String, String> {
        let value = field(name)?;
        if value.trim().is_empty() {
            return Err(format!("CSV line {line}: required field {name} is empty"));
        }
        Ok(value.to_owned())
    };

    let provider_id = required("provider_id")?;
    if provider_id != "nera" {
        return Err(format!(
            "CSV line {line}: provider_id must be 'nera' for this importer"
        ));
    }
    let product_id = required("product_id")?;
    validate_id(&product_id, "product_id", line)?;
    let variant_input = required("variant_id")?;
    let variant_id = if variant_input == "unknown" {
        None
    } else {
        validate_id(&variant_input, "variant_id", line)?;
        Some(variant_input)
    };

    let price_amount = required("source_price_amount")?;
    validate_amount(&price_amount, "source_price_amount", line)?;
    let price_currency = required("source_price_currency")?;
    validate_currency_label(&price_currency, "source_price_currency", line)?;

    let shipping_status = required("shipping_status")?;
    let shipping_amount_input = required("shipping_amount")?;
    let shipping_currency_input = required("shipping_currency")?;
    let (shipping_amount, shipping_currency) = match shipping_status.as_str() {
        "known" => {
            validate_amount(&shipping_amount_input, "shipping_amount", line)?;
            validate_currency_label(&shipping_currency_input, "shipping_currency", line)?;
            (Some(shipping_amount_input), Some(shipping_currency_input))
        }
        "unknown" if shipping_amount_input == "unknown" && shipping_currency_input == "unknown" => {
            (None, None)
        }
        "unknown" => {
            return Err(format!(
                "CSV line {line}: unknown shipping requires 'unknown' in both shipping amount and currency"
            ));
        }
        _ => {
            return Err(format!(
                "CSV line {line}: shipping_status must be 'known' or 'unknown'"
            ));
        }
    };

    let (destination_country, destination_region, destination_postal_code) =
        parse_destination(&required("destination")?, line)?;
    let availability_input = required("availability_status")?;
    let availability_status = match availability_input.as_str() {
        "in_stock" | "available" => "available",
        "out_of_stock" | "unavailable" => "unavailable",
        "preorder" => "preorder",
        "unknown" => "unknown",
        _ => return Err(format!("CSV line {line}: availability_status must be in_stock, out_of_stock, preorder, or unknown")),
    }.to_owned();
    let availability_text_input = required("availability_source_text")?;
    let availability_source_text =
        (availability_text_input != "unknown").then_some(availability_text_input);
    if availability_status != "unknown" && availability_source_text.is_none() {
        return Err(format!(
            "CSV line {line}: known availability requires source text"
        ));
    }

    let delivery_input = required("delivery_estimate")?;
    let delivery_estimate_source_text = (delivery_input != "unknown").then_some(delivery_input);
    let source_uri = required("source_uri")?;
    validate_nera_uri(&source_uri, line)?;
    let source_observed_input = required("source_observed_at")?;
    let fetched_input = required("fetched_at")?;
    let (source_observed_at, fetched_at) =
        validate_timestamps(&source_observed_input, &fetched_input, line)?;
    let raw_snapshot_ref = required("raw_snapshot_ref")?;
    validate_raw_snapshot_ref(&raw_snapshot_ref, line)?;
    match required("source_status")?.as_str() {
        "ok" => {}
        "error" => return Err(format!("CSV line {line}: source status is error")),
        "blocked" => return Err(format!("CSV line {line}: source is blocked")),
        _ => {
            return Err(format!(
                "CSV line {line}: source_status must be ok, error, or blocked"
            ));
        }
    }

    Ok(Observation {
        provider_id,
        product_id,
        variant_id,
        price_amount,
        price_currency,
        shipping_amount,
        shipping_currency,
        destination_country,
        destination_region,
        destination_postal_code,
        availability_status,
        availability_source_text,
        delivery_estimate_source_text,
        source_uri,
        source_observed_at,
        fetched_at,
        raw_snapshot_ref,
    })
}

fn validate_id(value: &str, name: &str, line: usize) -> Result<(), String> {
    if value.trim() != value || value.chars().any(char::is_whitespace) {
        return Err(format!(
            "CSV line {line}: {name} must not contain surrounding or internal whitespace"
        ));
    }
    Ok(())
}

fn validate_amount(value: &str, name: &str, line: usize) -> Result<(), String> {
    if value.is_empty() || value.trim() != value {
        return Err(format!(
            "CSV line {line}: {name} must be a non-negative decimal string without whitespace"
        ));
    }
    let mut parts = value.split('.');
    let whole = parts.next().unwrap_or_default();
    let fraction = parts.next();
    let valid_whole = !whole.is_empty() && whole.bytes().all(|byte| byte.is_ascii_digit());
    let valid_fraction = fraction.is_none_or(|digits| {
        !digits.is_empty() && digits.bytes().all(|byte| byte.is_ascii_digit())
    });
    if !valid_whole || !valid_fraction || parts.next().is_some() {
        return Err(format!(
            "CSV line {line}: {name} must be a non-negative decimal string"
        ));
    }
    Ok(())
}

fn validate_currency_label(value: &str, name: &str, line: usize) -> Result<(), String> {
    if value.trim() != value {
        return Err(format!(
            "CSV line {line}: {name} must not have surrounding whitespace"
        ));
    }
    Ok(())
}

fn parse_destination(
    value: &str,
    line: usize,
) -> Result<(Option<String>, Option<String>, Option<String>), String> {
    if value == "unknown" {
        return Ok((None, None, None));
    }
    if value.trim() != value || value.chars().any(char::is_whitespace) {
        return Err(format!(
            "CSV line {line}: destination must not contain surrounding or internal whitespace"
        ));
    }
    let parts: Vec<_> = value.split('-').collect();
    if !(1..=3).contains(&parts.len()) || parts.iter().any(|part| part.is_empty()) {
        return Err(format!(
            "CSV line {line}: destination must be country[-region[-postal_code]] or 'unknown'"
        ));
    }
    Ok((
        Some(parts[0].to_owned()),
        parts.get(1).map(|part| (*part).to_owned()),
        parts.get(2).map(|part| (*part).to_owned()),
    ))
}

fn validate_raw_snapshot_ref(value: &str, line: usize) -> Result<(), String> {
    let Some(digest) = value.strip_prefix("sha256:") else {
        return Err(format!(
            "CSV line {line}: raw_snapshot_ref must be sha256:<lowercase-hex-digest>"
        ));
    };
    if digest.len() != 64
        || !digest
            .bytes()
            .all(|byte| byte.is_ascii_digit() || (b'a'..=b'f').contains(&byte))
    {
        return Err(format!(
            "CSV line {line}: raw_snapshot_ref must contain exactly 64 lowercase hex digits"
        ));
    }
    Ok(())
}

fn validate_nera_uri(value: &str, line: usize) -> Result<(), String> {
    let Some(rest) = value.strip_prefix("https://") else {
        return Err(format!(
            "CSV line {line}: source_uri must use HTTPS on neramsc.ru"
        ));
    };
    let authority = rest.split(['/', '?', '#']).next().unwrap_or_default();
    if authority != "neramsc.ru" || value.chars().any(char::is_whitespace) {
        return Err(format!(
            "CSV line {line}: source_uri must be a public neramsc.ru URL"
        ));
    }
    Ok(())
}

fn validate_timestamps(
    source_observed_at: &str,
    fetched_at: &str,
    line: usize,
) -> Result<(Option<String>, String), String> {
    let observed_instant = if source_observed_at == "unknown" {
        None
    } else {
        Some(
            DateTime::<FixedOffset>::parse_from_rfc3339(source_observed_at).map_err(|_| {
                format!("CSV line {line}: source_observed_at must be RFC 3339 or 'unknown'")
            })?,
        )
    };
    let fetched = DateTime::<FixedOffset>::parse_from_rfc3339(fetched_at)
        .map_err(|_| format!("CSV line {line}: fetched_at must be RFC 3339"))?;
    if observed_instant
        .as_ref()
        .is_some_and(|observed| fetched < *observed)
    {
        return Err(format!(
            "CSV line {line}: fetched_at cannot precede source_observed_at"
        ));
    }
    let source_observed_at =
        (source_observed_at != "unknown").then(|| source_observed_at.to_owned());
    let fetched_at = fetched
        .with_timezone(&Utc)
        .to_rfc3339_opts(SecondsFormat::AutoSi, true);
    Ok((source_observed_at, fetched_at))
}
