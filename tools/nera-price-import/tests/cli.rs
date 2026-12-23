use std::io::Write;
use std::process::{Command, Output, Stdio};

const EXPECTED_HEADERS: &str = "provider_id,product_id,variant_id,source_price_amount,source_price_currency,shipping_amount,shipping_currency,shipping_status,destination,availability_status,availability_source_text,delivery_estimate,source_uri,source_observed_at,fetched_at,raw_snapshot_ref,source_status";
const SNAPSHOT_A: &str = "sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";

fn run_input(input: &str) -> Output {
    let mut child = Command::new(env!("CARGO_BIN_EXE_nera-price-import"))
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .expect("start CLI");
    child
        .stdin
        .take()
        .expect("stdin")
        .write_all(input.as_bytes())
        .expect("write input");
    child.wait_with_output().expect("wait for CLI")
}

fn fixture(name: &str) -> String {
    std::fs::read_to_string(format!("tests/fixtures/{name}")).expect("read fixture")
}

fn valid_row() -> String {
    format!(
        "nera,product-001,variant-001,1234.50,RUB,300.00,RUB,known,RU-MOW,in_stock,many,up to 2 days,https://neramsc.ru/catalog/example,2026-12-12T10:00:00+03:00,2026-12-12T10:03:00+03:00,{SNAPSHOT_A},ok"
    )
}

#[test]
fn valid_csv_emits_marketds_v1_documents_and_preserves_source_precision() {
    let output = run_input(&fixture("valid.csv"));
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let result: serde_json::Value = serde_json::from_slice(&output.stdout).expect("valid JSON");
    let documents = result.as_array().expect("array of v1 documents");
    assert_eq!(documents.len(), 2);
    assert_eq!(documents[0]["schema_version"], 1);
    assert_eq!(documents[0]["payload"]["provider_id"], "nera");
    assert_eq!(documents[0]["payload"]["price"]["amount"], "1234.50");
    assert_eq!(documents[1]["payload"]["price"]["amount"], "1234.500");
    assert_eq!(documents[0]["payload"]["price"]["currency"], "RUB");
    assert_eq!(documents[0]["payload"]["variant_id"], "variant-001");
    assert_eq!(documents[0]["payload"]["destination"]["country"], "RU");
    assert_eq!(documents[0]["payload"]["destination"]["region"], "MOW");
    assert_eq!(
        documents[0]["payload"]["source_observed_at"],
        "2026-12-12T10:00:00+03:00"
    );
    assert_eq!(
        documents[0]["payload"]["fetched_at"],
        "2026-12-12T07:03:00Z"
    );
    assert_eq!(documents[0]["payload"]["raw_snapshot_ref"], SNAPSHOT_A);
}

#[test]
fn explicit_unknowns_map_to_null_without_inventing_source_values() {
    let output = run_input(&fixture("unknown-logistics.csv"));
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let result: serde_json::Value = serde_json::from_slice(&output.stdout).expect("valid JSON");
    let documents = result.as_array().unwrap();
    let known_stock = &documents[0]["payload"];
    assert!(known_stock["shipping"]["amount"].is_null());
    assert!(known_stock["shipping"]["currency"].is_null());
    assert_eq!(known_stock["availability"]["status"], "available");
    assert!(known_stock["delivery_estimate"]["source_text"].is_null());
    let unknown_stock = &documents[1]["payload"];
    assert_eq!(unknown_stock["availability"]["status"], "unknown");
    assert!(unknown_stock["availability"]["source_text"].is_null());
    assert!(unknown_stock["source_observed_at"].is_null());
}

#[test]
fn source_currency_and_missing_source_time_are_preserved_as_explicit_values() {
    let input = format!(
        "{EXPECTED_HEADERS}\n{}\n",
        valid_row()
            .replace(",RUB,300.00,RUB,", ",руб.,300.00,руб.,")
            .replace("2026-12-12T10:00:00+03:00", "unknown")
    );
    let output = run_input(&input);
    assert!(output.status.success());
    let result: serde_json::Value = serde_json::from_slice(&output.stdout).unwrap();
    let payload = &result[0]["payload"];
    assert_eq!(payload["price"]["currency"], "руб.");
    assert!(payload["source_observed_at"].is_null());
}

#[test]
fn missing_reordered_or_extra_headers_are_rejected_without_json() {
    let row = valid_row();
    for header in [
        EXPECTED_HEADERS.replacen("variant_id,", "", 1),
        format!("extra,{EXPECTED_HEADERS}"),
        EXPECTED_HEADERS.replace("provider_id,product_id", "product_id,provider_id"),
    ] {
        let output = run_input(&format!("{header}\n{row}\n"));
        assert!(!output.status.success());
        assert!(output.stdout.is_empty());
    }
}

#[test]
fn html_and_malformed_csv_are_rejected_without_partial_output() {
    for input in [
        "<!doctype html><html><body>blocked</body></html>".to_owned(),
        format!("{EXPECTED_HEADERS}\n\"unterminated"),
    ] {
        let output = run_input(&input);
        assert!(!output.status.success());
        assert!(output.stdout.is_empty());
    }
}

#[test]
fn missing_required_values_are_rejected() {
    let input = format!(
        "{EXPECTED_HEADERS}\n{}\n",
        valid_row().replace("1234.50", "")
    );
    let output = run_input(&input);
    assert!(!output.status.success());
    assert!(output.stdout.is_empty());
}

#[test]
fn malformed_amounts_timestamps_and_snapshot_refs_are_rejected() {
    for row in [
        valid_row().replace("1234.50", "\"12,50\""),
        valid_row().replace("2026-12-12T10:00:00+03:00", "yesterday"),
        valid_row().replace("2026-12-12T10:03:00+03:00", "2026-12-12T09:00:00+03:00"),
        valid_row().replace(SNAPSHOT_A, "snapshots/nera-001.csv"),
    ] {
        let output = run_input(&format!("{EXPECTED_HEADERS}\n{row}\n"));
        assert!(!output.status.success());
        assert!(output.stdout.is_empty());
    }
}

#[test]
fn source_errors_and_blocked_sources_are_rejected() {
    for state in ["error", "blocked"] {
        let output = run_input(&format!(
            "{EXPECTED_HEADERS}\n{}\n",
            valid_row().replace(",ok", &format!(",{state}"))
        ));
        assert!(!output.status.success());
        assert!(output.stdout.is_empty());
    }
}

#[test]
fn non_nera_and_http_source_uris_are_rejected() {
    for uri in ["https://example.com/product", "http://neramsc.ru/product"] {
        let output = run_input(&format!(
            "{EXPECTED_HEADERS}\n{}\n",
            valid_row().replace("https://neramsc.ru/catalog/example", uri)
        ));
        assert!(!output.status.success());
        assert!(output.stdout.is_empty());
    }
}

#[test]
fn invalid_row_prevents_partial_json_for_a_valid_batch_prefix() {
    let input = format!(
        "{EXPECTED_HEADERS}\n{}\n{}\n",
        valid_row(),
        valid_row().replace("1234.50", "-5")
    );
    let output = run_input(&input);
    assert!(!output.status.success());
    assert!(output.stdout.is_empty());
}

#[test]
fn duplicate_product_variant_and_source_identity_are_rejected() {
    let row = valid_row();
    let output = run_input(&format!("{EXPECTED_HEADERS}\n{row}\n{row}\n"));
    assert!(!output.status.success());
    assert!(output.stdout.is_empty());
}
