"""TSX — **Chi tiết chỉ tiêu** (Metric Detail Workspace): hợp đồng dữ liệu thật.

Bằng chứng
----------
1. **Một hợp đồng duy nhất** cho 8 màn TSX: giá trị + lịch sử + so sánh + dòng đầu vào
   + bước tính + dữ liệu nguồn + ma trận + phụ thuộc + kiểm chứng + provenance.
2. **Dữ liệu thật** — SEC EDGAR XBRL (fixture offline `sec_edgar_companyfacts_sample.json`,
   Alphabet Inc. CIK 0001652044, 10-K, FY2023–FY2025, USD, US GAAP).
3. **Không bịa** — mọi ô thiếu dữ liệu mang `status` + `reason`; dòng nguồn rỗng ⇒
   `provenanceStatus = none`; chỉ tiêu không có trong registry ⇒ lỗi có mã ổn định.
4. **Kiểm chứng được** — tái tính từ raw fact phải khớp giá trị đang phục vụ.

Nguyên tắc: test này **không** dùng mạng — adapter SEC trả về fixture tĩnh.
"""
from __future__ import annotations

import json
from pathlib import Path

import pytest
from django.test import Client

from func.app.insight.insight_app_service import InsightService, MetricDetailError
from func.dom.insight.metric_definitions import (
    METRIC_DEFINITIONS,
    dependent_codes,
    has_dependency_cycle,
)
from func.dom.insight.metric_detail import (
    CONSISTENCY_PASS,
    CONSISTENCY_SKIPPED,
    MATRIX_ROW_KIND_METRIC,
    MATRIX_ROW_KIND_SOURCE,
)
from func.dom.insight.period import (
    DATA_STATUS_PARTIAL,
    DATA_STATUS_REAL,
    FIXTURE_SOURCE_ID,
    PROVENANCE_STATUS_NONE,
    PROVENANCE_STATUS_VERIFIED,
    PeriodFact,
)
from func.dom.insight.period_compare import (
    delta_pct,
    period_grain,
    period_sort_key,
    previous_period,
    same_grain,
    yoy_period,
)

FIXTURE = Path(__file__).parent / "fixtures" / "sec_edgar_companyfacts_sample.json"

ALPHABET_FY2024 = {
    "DT": 350_018_000_000.0,
    "LNST": 100_118_000_000.0,
    "TS": 450_256_000_000.0,
    "VCSH": 325_084_000_000.0,
    "WC": 74_589_000_000.0,
    "LN_GIU_LAI": 245_084_000_000.0,
    "EBIT": 112_390_000_000.0,
    "PBT": 119_815_000_000.0,
    "THUE": 19_697_000_000.0,
    "NO": 125_172_000_000.0,
    "TS_NHANH": 163_711_000_000.0,
    "NO_NHANH": 89_122_000_000.0,
    "TIEN": 23_466_000_000.0,
    "AR": 52_340_000_000.0,
    "NO_DAI_HAN": 10_883_000_000.0,
    "NO_DAI_HAN_NH": 999_000_000.0,
}


@pytest.fixture(scope="module")
def companyfacts() -> dict:
    return json.loads(FIXTURE.read_text(encoding="utf-8"))


@pytest.fixture()
def sec_service(companyfacts, monkeypatch):
    """Service đã nạp dữ liệu SEC thật (offline) cho org ``CIK0001652044``."""
    from func.app.insight.sources import sec_edgar

    monkeypatch.setattr(sec_edgar, "fetch_companyfacts", lambda cik, **kw: companyfacts)
    svc = InsightService(persist_enabled=False)
    payload = sec_edgar.build_periods(companyfacts)
    svc.importBulk(
        {"orgTaxId": "CIK0001652044", "periods": payload["periods"]}
    )
    return svc


# ══════════════════════════════════════════════════════════════════════
# 1. Grain & so sánh kỳ — nền tảng của mọi phép so sánh
# ══════════════════════════════════════════════════════════════════════


def test_period_grain_detection():
    assert period_grain("2024-FY") == "Y"
    assert period_grain("2024") == "Y"
    assert period_grain("2024-Q3") == "Q"
    assert period_grain("2024-06") == "M"
    assert period_grain("abc") == "UNKNOWN"


def test_period_sort_key_puts_fy_at_end_of_year():
    """`YYYY-FY` là kỳ **bao trùm cả năm** ⇒ phải ở cuối năm (BR-TSX-044)."""
    assert period_sort_key("2024-FY") == "2024-12"
    assert period_sort_key("2024-Q3") == "2024-07"
    assert period_sort_key("2024-06") == "2024-06"
    assert period_sort_key("2024-Q4") > period_sort_key("2024-06")


def test_previous_and_yoy_respect_grain():
    assert previous_period("2024-FY") == "2023-FY"
    assert previous_period("2024-Q3") == "2024-Q2"
    assert previous_period("2024-Q1") == "2023-Q4"
    assert previous_period("2024-06") == "2024-05"
    assert previous_period("2024-01") == "2023-12"
    assert yoy_period("2024-Q3") == "2023-Q3"
    assert yoy_period("2024-06") == "2023-06"
    assert yoy_period("2024-FY") == "2023-FY"


def test_same_grain_blocks_cross_grain_comparison():
    assert same_grain("2024-FY", "2023-FY") is True
    assert same_grain("2024-Q3", "2023-Q3") is True
    assert same_grain("2024-FY", "2024-Q3") is False
    assert same_grain("2024-06", "2024-Q2") is False


def test_delta_pct_never_returns_zero_for_missing_or_zero_base():
    assert delta_pct(None, 10.0) is None
    assert delta_pct(10.0, None) is None
    assert delta_pct(10.0, 0.0) is None
    assert delta_pct(12.0, 10.0) == pytest.approx(20.0)
    assert delta_pct(8.0, 10.0) == pytest.approx(-20.0)
    # Mẫu số âm ⇒ dùng trị tuyệt đối
    assert delta_pct(-12.0, -10.0) == pytest.approx(-20.0)


# ══════════════════════════════════════════════════════════════════════
# 2. Đồ thị phụ thuộc — không được có chu trình
# ══════════════════════════════════════════════════════════════════════


def test_dependency_graph_is_acyclic():
    assert has_dependency_cycle() is False


def test_dependents_are_resolved_from_registry():
    assert dependent_codes("#30.1") == ["#30"]
    assert dependent_codes("#30") == []
    assert METRIC_DEFINITIONS["#30"].depends_on == ("#30.1", "#30.2", "#30.3")
    assert METRIC_DEFINITIONS["#233"].depends_on == ("#234",)


# ══════════════════════════════════════════════════════════════════════
# 3. data_status / provenance_status — không tuyên bố quá tay
# ══════════════════════════════════════════════════════════════════════


def test_external_source_without_filing_evidence_is_not_real():
    """Nguồn ngoài mà **không** có accession ⇒ chưa xác minh ⇒ `partial`, không phải `real`."""
    f = PeriodFact(
        "2024-FY",
        {"DT": 100.0, "LNST": 10.0, "TS": 200.0, "VCSH": 80.0},
        {"sourceId": "SEC_EDGAR_XBRL", "sourceLabel": "không kèm accession"},
    )
    assert f.data_status == DATA_STATUS_PARTIAL
    assert f.has_filing_evidence is False


def test_external_source_with_accession_is_real():
    f = PeriodFact(
        "2024-FY",
        {"DT": 100.0, "LNST": 10.0, "TS": 200.0, "VCSH": 80.0},
        {"sourceId": "SEC_EDGAR_XBRL", "accessionNumbers": ["0001652044-25-000014"]},
    )
    assert f.data_status == DATA_STATUS_REAL


def test_provenance_status_reflects_raw_facts():
    from func.dom.insight.source_fact import SourceFact

    empty = PeriodFact("2024-FY", {"DT": 1.0}, {"sourceId": "X"})
    assert empty.provenance_status == PROVENANCE_STATUS_NONE

    verified = PeriodFact(
        "2024-FY",
        {"DT": 1.0},
        {"sourceId": "X"},
        [SourceFact(internal_code="DT", value=1.0, accession="acc", filed="2025-01-01")],
    )
    assert verified.provenance_status == PROVENANCE_STATUS_VERIFIED


def test_fixture_source_is_never_real():
    f = PeriodFact(
        "2024-FY",
        {"DT": 100.0, "LNST": 10.0, "TS": 200.0, "VCSH": 80.0},
        {"sourceId": FIXTURE_SOURCE_ID},
    )
    assert f.data_status == "fixture"


# ══════════════════════════════════════════════════════════════════════
# 4. Hợp đồng chi tiết chỉ tiêu — dữ liệu SEC thật
# ══════════════════════════════════════════════════════════════════════


def test_metric_detail_roe_ground_truth_from_sec_values(sec_service):
    """ROE của FY2024 phải bằng LNST / VCSH trên số 10-K thật."""
    detail = sec_service.metricDetail("CIK0001652044", "#30", "2024-FY")
    assert detail["metric"]["code"] == "#30"
    assert detail["periodId"] == "2024-FY"
    assert detail["dataStatus"] == "real"
    assert detail["provenanceStatus"] == PROVENANCE_STATUS_VERIFIED

    f = ALPHABET_FY2024
    assert detail["value"]["value"] == pytest.approx(f["LNST"] / f["VCSH"])
    # Quy ước contract: `roe` là **phân số**, hiển thị ×100.
    assert detail["value"]["scale"] == 100.0
    assert detail["displayValue"] == pytest.approx(f["LNST"] / f["VCSH"] * 100)


def test_metric_detail_history_covers_all_periods(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#30", "2024-FY")
    ids = [p["periodId"] for p in detail["history"]]
    assert ids == ["2023-FY", "2024-FY", "2025-FY"]
    assert all(p["grain"] == "Y" for p in detail["history"])


def test_metric_detail_comparisons_use_same_grain(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#30", "2024-FY")
    by_kind = {c["kind"]: c for c in detail["comparisons"]}
    assert by_kind["PREVIOUS"]["periodId"] == "2023-FY"
    assert by_kind["YOY"]["periodId"] == "2023-FY"
    assert by_kind["PREVIOUS"]["value"] is not None
    assert by_kind["PREVIOUS"]["deltaPct"] is not None
    assert by_kind["YOY"]["dataStatus"] == "real"


def test_metric_detail_inputs_carry_source_rows(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#30", "2024-FY")
    codes = {i["code"] for i in detail["inputs"]}
    assert codes == {"DT", "LNST", "TS", "VCSH"}
    dt = next(i for i in detail["inputs"] if i["code"] == "DT")
    assert dt["value"] == ALPHABET_FY2024["DT"]
    assert dt["status"] == "OK"
    assert dt["sourceTag"] == "RevenueFromContractWithCustomerExcludingAssessedTax"
    assert dt["accession"]
    assert dt["filingUrl"] and "sec.gov" in dt["filingUrl"]


def test_metric_detail_steps_have_domain_computed_values(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#30", "2024-FY")
    steps = detail["steps"]
    assert [s["resultField"] for s in steps] == [
        "profitMargin",
        "assetTurnover",
        "equityMultiplier",
        "roe",
    ]
    f = ALPHABET_FY2024
    assert steps[0]["value"] == pytest.approx(f["LNST"] / f["DT"])
    assert steps[3]["value"] == pytest.approx(f["LNST"] / f["VCSH"])


def test_metric_detail_source_facts_are_real(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#30", "2024-FY")
    facts = detail["sourceFacts"]
    assert facts, "phải có dòng số liệu gốc"
    dt = next(f for f in facts if f["internalCode"] == "DT")
    assert dt["tag"] == "RevenueFromContractWithCustomerExcludingAssessedTax"
    assert dt["unit"] == "USD"
    assert dt["accession"] == "0001652044-25-000014"
    assert dt["form"] == "10-K"
    assert dt["filed"] == "2025-02-05"
    assert dt["normalizedValue"] == dt["value"]
    assert dt["sourceName"] == "SEC_EDGAR_XBRL"
    # Dòng suy diễn phải được đánh dấu, không trộn với số báo cáo trực tiếp.
    wc = next(f for f in facts if f["internalCode"] == "WC")
    assert wc["derived"] is True
    assert wc["derivedRule"]


def test_metric_detail_matrix_has_derived_and_source_rows(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#30", "2024-FY")
    matrix = detail["matrix"]
    kinds = {r["code"]: r["kind"] for r in matrix["rows"]}
    assert kinds["#30"] == MATRIX_ROW_KIND_METRIC
    assert kinds["#30.1"] == MATRIX_ROW_KIND_METRIC
    assert kinds["DT"] == MATRIX_ROW_KIND_SOURCE
    assert matrix["columns"] == ["2023-FY", "2024-FY", "2025-FY"]
    cell = next(
        c for c in matrix["cells"] if c["rowCode"] == "#30.1" and c["columnId"] == "2024-FY"
    )
    assert cell["status"] == "OK"
    assert cell["value"] == pytest.approx(ALPHABET_FY2024["LNST"] / ALPHABET_FY2024["DT"])


def test_metric_detail_dependencies_are_reported(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#30", "2024-FY")
    assert detail["dependencies"]["dependsOn"] == ["#30.1", "#30.2", "#30.3"]
    assert detail["dependencies"]["dependents"] == []


def test_metric_detail_consistency_checks_pass(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#30", "2024-FY")
    checks = {c["checkId"]: c for c in detail["consistency"]}
    assert checks["dupont-product"]["status"] == CONSISTENCY_PASS
    # Tái tính từ raw fact phải khớp giá trị đang phục vụ.
    assert checks["recompute-from-raw-facts"]["status"] == CONSISTENCY_PASS


def test_metric_detail_roic_consistency_checks(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#234", "2024-FY")
    checks = {c["checkId"]: c for c in detail["consistency"]}
    assert checks["roic-ratio"]["status"] == CONSISTENCY_PASS
    assert checks["spread-bridge"]["status"] == CONSISTENCY_PASS
    assert checks["eva-bridge"]["status"] == CONSISTENCY_PASS
    assert detail["model"]["modelId"] == "ROIC_DAMODARAN_2007"
    assert detail["model"]["source"]


def test_metric_detail_model_provenance_is_published(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#257", "2024-FY")
    model = detail["model"]
    assert model["modelId"] == "ALTMAN_Z_DOUBLE_PRIME_1995"
    assert model["formula"]
    assert model["scope"]
    assert model["limitations"]
    assert model["source"]
    checks = {c["checkId"]: c for c in detail["consistency"]}
    assert checks["altman-z"]["status"] == CONSISTENCY_PASS


def test_metric_detail_rejects_unknown_metric(sec_service):
    with pytest.raises(MetricDetailError) as err:
        sec_service.metricDetail("CIK0001652044", "#999999", "2024-FY")
    assert err.value.code == "METRIC_NOT_SUPPORTED"
    assert err.value.status == 404


def test_metric_detail_rejects_unknown_period(sec_service):
    with pytest.raises(MetricDetailError) as err:
        sec_service.metricDetail("CIK0001652044", "#30", "2099-FY")
    assert err.value.code == "PERIOD_NOT_FOUND"


def test_metric_detail_defaults_to_latest_period(sec_service):
    detail = sec_service.metricDetail("CIK0001652044", "#30")
    assert detail["periodId"] == "2025-FY"


# ══════════════════════════════════════════════════════════════════════
# 5. Dữ liệu demo — không được giả làm thật
# ══════════════════════════════════════════════════════════════════════


def test_demo_detail_is_marked_fixture_and_has_no_raw_facts():
    svc = InsightService(persist_enabled=False)
    detail = svc.metricDetail(None, "#30", "2026-Q2")
    assert detail["dataStatus"] == "fixture"
    assert detail["provenanceStatus"] == PROVENANCE_STATUS_NONE
    assert detail["sourceFacts"] == []
    # Phải **cảnh báo** chứ không im lặng giả vờ có dòng nguồn.
    assert any("chuẩn hoá" in w for w in detail["warnings"])
    # Kiểm chứng từ raw fact không thực hiện được ⇒ SKIPPED, không phải PASS.
    checks = {c["checkId"]: c for c in detail["consistency"]}
    assert checks["recompute-from-raw-facts"]["status"] == CONSISTENCY_SKIPPED


def test_detail_of_empty_org_raises():
    svc = InsightService(persist_enabled=False)
    with pytest.raises(MetricDetailError) as err:
        svc.metricDetail("KHONG-CO-DU-LIEU", "#30")
    assert err.value.code == "NO_DATA"


# ══════════════════════════════════════════════════════════════════════
# 6. Persist — dòng nguồn gốc phải sống sót sau restart
# ══════════════════════════════════════════════════════════════════════


def test_raw_facts_survive_snapshot_roundtrip(tmp_path, companyfacts, monkeypatch):
    """Sau restart, provenance (tag · accession · ngày công bố) không được mất."""
    from func.app.insight.sources import sec_edgar

    monkeypatch.setattr(sec_edgar, "fetch_companyfacts", lambda cik, **kw: companyfacts)
    path = tmp_path / "insight-store.json"

    svc = InsightService(persist_enabled=True, persist_path=str(path))
    payload = sec_edgar.build_periods(companyfacts)
    svc.importBulk({"orgTaxId": "CIK0001652044", "periods": payload["periods"]})
    svc._persist()

    reloaded = InsightService(persist_enabled=True, persist_path=str(path))
    fact = reloaded.by_org["CIK0001652044"]["2024-FY"]
    assert fact.hasRawFacts is True
    assert fact.provenance_status == PROVENANCE_STATUS_VERIFIED
    assert fact.data_status == DATA_STATUS_REAL
    raw = fact.rawFact("DT")
    assert raw is not None
    assert raw.tag == "RevenueFromContractWithCustomerExcludingAssessedTax"
    assert raw.accession == "0001652044-25-000014"


# ══════════════════════════════════════════════════════════════════════
# 7. API — POST /api/v1/insight/metric-detail
# ══════════════════════════════════════════════════════════════════════


@pytest.fixture()
def sec_offline(monkeypatch, companyfacts):
    from func.app.insight.sources import sec_edgar

    def _fake_fetch(cik, **kwargs):
        return companyfacts

    monkeypatch.setattr(sec_edgar, "fetch_companyfacts", _fake_fetch)
    return companyfacts


@pytest.mark.django_db
def test_api_metric_detail_returns_full_contract(sec_offline):
    c = Client()
    base = "/api/v1/insight"
    c.post(
        f"{base}/bctc/import",
        data=json.dumps(
            {
                "orgTaxId": "CIK0001652044",
                "source": {"sourceId": "SEC_EDGAR_XBRL", "cik": "0001652044"},
            }
        ),
        content_type="application/json",
    )
    r = c.post(
        f"{base}/metric-detail",
        data=json.dumps(
            {"orgTaxId": "CIK0001652044", "metricCode": "#30", "periodId": "2024-FY"}
        ),
        content_type="application/json",
    )
    assert r.status_code == 200
    body = r.json()
    for key in (
        "metric",
        "periodId",
        "value",
        "displayValue",
        "dataStatus",
        "provenanceStatus",
        "certStatus",
        "source",
        "history",
        "comparisons",
        "inputs",
        "steps",
        "sourceFacts",
        "matrix",
        "dependencies",
        "consistency",
        "model",
        "warnings",
    ):
        assert key in body, key
    assert body["dataStatus"] == "real"
    assert body["provenanceStatus"] == PROVENANCE_STATUS_VERIFIED
    assert body["source"]["accessionNumbers"]
    assert body["sourceFacts"]


@pytest.mark.django_db
def test_api_metric_detail_unknown_metric_returns_stable_code(sec_offline):
    c = Client()
    r = c.post(
        "/api/v1/insight/metric-detail",
        data=json.dumps({"metricCode": "#999999"}),
        content_type="application/json",
    )
    assert r.status_code == 404
    assert "METRIC_NOT_SUPPORTED" in r.content.decode("utf-8")


# ══════════════════════════════════════════════════════════════════════
# 8. API — GET /api/v1/insight/metrics (registry chỉ tiêu của workspace)
# ══════════════════════════════════════════════════════════════════════

WORKSPACE_CODES = {"#30", "#30.1", "#30.2", "#30.3", "#234", "#233", "#141", "#257"}


@pytest.mark.django_db
def test_api_metrics_lists_workspace_registry(sec_offline):
    c = Client()
    r = c.get("/api/v1/insight/metrics")
    assert r.status_code == 200
    body = r.json()
    assert isinstance(body, list)
    assert {m["code"] for m in body} == WORKSPACE_CODES
    for m in body:
        assert m["label"]
        assert m["pack"] in {"dupont", "roic", "zscore"}
        assert m["field"]
        assert m["unit"] in {"ratio", "percent", "money", "score"}
        assert m["scale"] > 0
        assert m["displayUnit"]


@pytest.mark.django_db
def test_api_metrics_is_read_only_and_needs_no_org(sec_offline):
    """Registry là danh mục tĩnh — không cần `orgTaxId`, không ghi gì."""
    c = Client()
    before = c.get("/api/v1/insight/metrics").json()
    c.post(
        "/api/v1/insight/bctc/import",
        data=json.dumps(
            {
                "orgTaxId": "CIK0001652044",
                "source": {"sourceId": "SEC_EDGAR_XBRL", "cik": "0001652044"},
            }
        ),
        content_type="application/json",
    )
    after = c.get("/api/v1/insight/metrics").json()
    assert before == after
    assert len(after) == len(METRIC_DEFINITIONS)


@pytest.mark.django_db
def test_api_metrics_matches_domain_registry(sec_offline):
    """Registry API không được lệch với SSOT domain."""
    c = Client()
    api = {m["code"]: m for m in c.get("/api/v1/insight/metrics").json()}
    assert set(api) == set(METRIC_DEFINITIONS)
    for code, d in METRIC_DEFINITIONS.items():
        assert api[code]["label"] == d.label
        assert api[code]["unit"] == d.unit
        assert api[code]["scale"] == d.scale
        assert api[code]["modelId"] == d.model_id

