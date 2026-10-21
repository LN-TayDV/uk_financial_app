"""TSX — dữ liệu thật end-to-end: công thức có provenance + nguồn ngoài đã xác minh.

Bằng chứng
----------
1. **Công thức** — mỗi phép tính phải khớp với công thức trong catalog (#30) hoặc với
   định nghĩa đã công bố (Altman 1995, Damodaran 2007), và phải **không** trả 0 khi
   thiếu dữ liệu.
2. **Dữ liệu** — số liệu lấy từ SEC EDGAR XBRL companyfacts (fixture cắt nhỏ offline
   trong `tests/fixtures/sec_edgar_companyfacts_sample.json`, nguồn: Alphabet Inc.
   CIK 0001652044, form 10-K, FY2023–FY2025, USD, US GAAP).
3. **API** — `POST /api/v1/insight/bctc/import` với khối `source` phải nạp được dữ liệu
   thật, gắn provenance và đánh dấu `dataStatus = real`.

Nguyên tắc: test này **không** dùng mạng — adapter được gọi với fixture tĩnh.
"""
from __future__ import annotations

import json
from decimal import Decimal
from pathlib import Path

import pytest
from django.test import Client

from func.app.insight.insight_app_service import InsightService
from func.app.insight.sources.sec_edgar import build_periods, select_annual_rows
from func.dom.insight.calculators import (
    Code,
    DupontCalculator,
    LiquidityCalculator,
    RoicCalculator,
    ZScoreCalculator,
)
from func.dom.insight.metric_result import MetricStatus
from func.dom.insight.model_provenance import (
    ALTMAN_EM_SCORE_1995,
    ALTMAN_Z_DOUBLE_PRIME_1995,
    DEFAULT_ALTMAN_MODEL,
)

FIXTURE = Path(__file__).parent / "fixtures" / "sec_edgar_companyfacts_sample.json"

#: Số liệu thật của Alphabet FY2024 (10-K filed 2025-02-05, accn 0001652044-25-000014).
#: Lấy trực tiếp từ fixture để đối chiếu độc lập với pipeline.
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


# ══════════════════════════════════════════════════════════════════════
# 1. Công thức — khớp catalog, có provenance, không trả 0 khi thiếu
# ══════════════════════════════════════════════════════════════════════


def _catalog_30(profit_margin: float, asset_turnover: float, equity_multiplier: float) -> float:
    """#30 qua engine chính (catalog là SSOT)."""
    from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
    from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest

    resp = FormulaEvaluateEngine.evaluate(
        FormulaEvaluateRequest(
            30,
            {
                "profitMargin": Decimal(str(profit_margin)),
                "assetTurnover": Decimal(str(asset_turnover)),
                "equityMultiplier": Decimal(str(equity_multiplier)),
            },
        )
    )
    assert resp.supported and resp.result is not None
    return float(resp.result)


def test_dupont_matches_catalog_formula_30():
    """DuPont 3 bước phải khớp #30 (catalog) trên cùng bộ input."""
    facts = {
        Code.DT: 350_018_000_000.0,
        Code.LNST: 100_118_000_000.0,
        Code.TS: 450_256_000_000.0,
        Code.VCSH: 325_084_000_000.0,
    }
    res = DupontCalculator().compute("2024-FY", facts)
    expected = _catalog_30(
        res.profit_margin.value, res.asset_turnover.value, res.equity_multiplier.value
    )
    assert abs(res.roe.value - expected) < 1e-12
    # ROE trên vốn chủ (số dư cuối kỳ) phải bằng LNST / VCSH
    assert abs(res.roe.value - facts[Code.LNST] / facts[Code.VCSH]) < 1e-12


def test_dupont_missing_pack_is_null_not_zero():
    """Thiếu pack ⇒ `null` + lý do, **không** phải 0."""
    res = DupontCalculator().compute("2024-FY", {Code.DT: 100.0, Code.LNST: 10.0})
    assert res.missing is True
    assert res.roe.value is None
    assert res.roe.status is MetricStatus.MISSING_INPUT
    assert res.roe.reason == "PACK_INCOMPLETE"


def test_zero_denominator_is_reported_not_zero():
    """Doanh thu = 0 ⇒ phép chia không xác định ⇒ `ZERO_DENOMINATOR`, không phải 0%."""
    res = DupontCalculator().compute(
        "2024-FY",
        {Code.DT: 0.0, Code.LNST: 10.0, Code.TS: 100.0, Code.VCSH: 50.0},
    )
    assert res.profit_margin.value is None
    assert res.profit_margin.status is MetricStatus.ZERO_DENOMINATOR
    assert res.roe.value is None
    assert res.roe.status is not MetricStatus.OK


def test_negative_equity_is_not_applicable():
    """Vốn chủ âm ⇒ đòn bẩy & ROE **không áp dụng** (không phải 0)."""
    res = DupontCalculator().compute(
        "2024-FY",
        {Code.DT: 100.0, Code.LNST: -10.0, Code.TS: 100.0, Code.VCSH: -50.0},
    )
    assert res.equity_multiplier.status is MetricStatus.NOT_APPLICABLE
    assert res.equity_multiplier.reason == "NEGATIVE_EQUITY"
    assert res.roe.value is None
    assert res.roe.status is MetricStatus.NOT_APPLICABLE


def test_zscore_uses_z_double_prime_with_constant_3_25():
    """Z″ (1995): z = 3.25 + 6.56·x1 + 3.26·x2 + 6.72·x3 + 1.05·x4 (vốn chủ **sổ sách**)."""
    facts = dict(ALPHABET_FY2024)
    res = ZScoreCalculator().compute("2024-FY", facts)
    x1 = facts[Code.WC] / facts[Code.TS]
    x2 = facts[Code.LN_GIU_LAI] / facts[Code.TS]
    x3 = facts[Code.EBIT] / facts[Code.TS]
    x4 = facts[Code.VCSH] / facts[Code.NO]
    expected = 3.25 + 6.56 * x1 + 3.26 * x2 + 6.72 * x3 + 1.05 * x4
    assert abs(res.x1.value - x1) < 1e-12
    assert abs(res.z.value - expected) < 1e-9
    assert res.provenance["modelId"] == ALTMAN_Z_DOUBLE_PRIME_1995
    assert res.provenance["equityMeasure"] == "book"
    # Hằng số bắt buộc phải có mặt (bản cũ thiếu +3.25).
    assert "3.25" in res.provenance["formula"]


def test_zscore_zone_boundaries_follow_registered_model():
    """Ngưỡng đúng theo phiên bản: >2.6 an toàn · 1.1–2.6 xám · <1.1 suy thoái."""
    calc = ZScoreCalculator()
    assert calc.model_id == DEFAULT_ALTMAN_MODEL

    def _zone(z_target: float) -> str:
        # dựng x1..x4 sao cho z = z_target (x1 = x2 = x4 = 0, x3 = (z − 3,25)/6,72)
        facts = {
            Code.WC: 0.0,
            Code.LN_GIU_LAI: 0.0,
            Code.EBIT: (z_target - 3.25) / 6.72,
            Code.VCSH: 0.0,
            Code.NO: 1.0,
            Code.TS: 1.0,
        }
        return calc.compute("t", facts).zone

    assert _zone(2.61) == "SAFE"
    assert _zone(2.6) == "GREY"
    assert _zone(1.1) == "GREY"
    assert _zone(1.09) == "DISTRESS"


def test_em_score_is_not_z_double_prime():
    """Catalog #257 là **EM Score** (3.25/0.66/6.72/1.05, không hằng số) — khác Z″."""
    facts = dict(ALPHABET_FY2024)
    zpp = ZScoreCalculator(ALTMAN_Z_DOUBLE_PRIME_1995).compute("2024-FY", facts)
    em = ZScoreCalculator(ALTMAN_EM_SCORE_1995).compute("2024-FY", facts)
    assert em.provenance["modelId"] == ALTMAN_EM_SCORE_1995
    assert abs(em.z.value - zpp.z.value) > 0.5
    assert em.provenance["coefficients"]["X1"] == 3.25
    assert zpp.provenance["coefficients"]["X1"] == 6.56


def test_roic_damodaran_invested_capital_and_effective_tax():
    """IC = vốn chủ + nợ có trả lãi − tiền ; thuế hiệu dụng suy từ kỳ (Damodaran 2007)."""
    facts = dict(ALPHABET_FY2024)
    res = RoicCalculator().compute("2024-FY", facts, wacc=0.1115)
    expected_ic = (
        facts[Code.VCSH] + facts[Code.NO_DAI_HAN] + facts[Code.NO_DAI_HAN_NH] - facts[Code.TIEN]
    )
    assert abs(res.invested_capital.value - expected_ic) < 1e-6
    assert res.provenance["investedCapitalMethod"] == "damodaran-book-debt"
    expected_tax = facts[Code.THUE] / facts[Code.PBT]
    assert abs(res.provenance["effectiveTaxRate"] - expected_tax) < 1e-12
    assert res.provenance["taxRateSource"] == "effective-from-period"
    expected_nopat = facts[Code.EBIT] * (1 - expected_tax)
    assert abs(res.nopat.value - expected_nopat) < 1e-3
    # Quy ước contract pack ROIC: `value` là **phần trăm** (8.0 = 8%), `scale = 1`.
    assert res.roic.scale == 1.0
    assert abs(res.roic.value - expected_nopat / expected_ic * 100) < 1e-9
    assert abs(res.spread.value - (expected_nopat / expected_ic - 0.1115) * 100) < 1e-9
    assert abs(res.wacc.value - 11.15) < 1e-9
    assert abs(res.eva.value - (expected_nopat - 0.1115 * expected_ic)) < 1e-3


def test_roic_legacy_invested_capital_is_flagged():
    """Không có nợ có trả lãi ⇒ fallback tổng nợ phải trả ⇒ **phải gắn cờ**."""
    facts = {Code.VCSH: 100.0, Code.NO: 50.0, Code.TIEN: 10.0, Code.EBIT: 20.0}
    res = RoicCalculator().compute("t", facts, wacc=0.1115)
    assert res.provenance["investedCapitalMethod"] == "legacy-total-liabilities"
    assert abs(res.invested_capital.value - 140.0) < 1e-9
    # Thuế không có dữ liệu kỳ → dùng tỷ lệ cấu hình, và phải ghi rõ nguồn.
    assert res.provenance["taxRateSource"] == "configured-default"


def test_liquidity_quick_ratio_variant_is_flagged():
    """Không có hàng tồn kho ⇒ biến thể (tiền + phải thu) / nợ NH ⇒ gắn cờ `method`."""
    facts = {Code.TS_NHANH: 100.0, Code.NO_NHANH: 50.0, Code.TIEN: 20.0, Code.AR: 30.0}
    res = LiquidityCalculator().compute("t", facts)
    assert abs(res.current_ratio.value - 2.0) < 1e-12
    assert abs(res.quick_ratio.value - 1.0) < 1e-12
    assert res.quick_ratio.method == "quick-cash-plus-ar"

    facts_with_inv = dict(facts)
    facts_with_inv[Code.HANG_TON] = 10.0
    res2 = LiquidityCalculator().compute("t", facts_with_inv)
    assert abs(res2.quick_ratio.value - 1.8) < 1e-12
    assert res2.quick_ratio.method == "quick-standard"


def test_every_model_declares_source_and_limitations():
    """Provenance bắt buộc có nguồn + giới hạn (không được tuyên bố chuẩn vô điều kiện)."""
    facts = dict(ALPHABET_FY2024)
    provs = [
        DupontCalculator().compute("t", facts).provenance,
        RoicCalculator().compute("t", facts, wacc=0.1115).provenance,
        ZScoreCalculator().compute("t", facts).provenance,
        LiquidityCalculator().compute("t", facts).provenance,
    ]
    for p in provs:
        assert p.get("modelId")
        assert p.get("source")
        assert p.get("limitations")
        assert p.get("scope")


# ══════════════════════════════════════════════════════════════════════
# 2. Nguồn ngoài — SEC EDGAR (fixture offline)
# ══════════════════════════════════════════════════════════════════════


def test_sec_build_periods_maps_real_values(companyfacts):
    """SEC → internal code: đúng số, đúng kỳ, đúng provenance."""
    res = build_periods(companyfacts)
    assert res["entityName"] == "Alphabet Inc."
    assert res["cik"] == "0001652044"
    assert [p["periodId"] for p in res["periods"]] == ["2023-FY", "2024-FY", "2025-FY"]

    fy2024 = next(p for p in res["periods"] if p["periodId"] == "2024-FY")
    for code, expected in ALPHABET_FY2024.items():
        assert fy2024["statements"][code] == expected, code
    # Vốn công tác là dòng **suy diễn** = TSNH − NONH
    assert fy2024["statements"]["WC"] == 163_711_000_000.0 - 89_122_000_000.0
    # Doanh thu FY2025 phải fallback sang tag `Revenues` (tag ưu tiên không có dòng)
    fy2025 = next(p for p in res["periods"] if p["periodId"] == "2025-FY")
    assert fy2025["source"]["tagMap"]["DT"] == "Revenues"
    assert fy2024["source"]["tagMap"]["DT"] == "RevenueFromContractWithCustomerExcludingAssessedTax"


def test_sec_period_provenance_is_complete(companyfacts):
    """Mỗi kỳ phải có nguồn, ngày công bố, chuẩn kế toán, đơn vị, accession."""
    res = build_periods(companyfacts)
    src = next(p for p in res["periods"] if p["periodId"] == "2024-FY")["source"]
    assert src["sourceId"] == "SEC_EDGAR_XBRL"
    assert src["accountingStandard"] == "US GAAP"
    assert src["currency"] == "USD"
    assert src["periodGrain"] == "Y"
    assert src["periodEnd"] == "2024-12-31"
    assert src["filedAt"] == "2025-02-05"          # 10-K gốc của FY2024
    assert src["accessionNumbers"]                 # có số báo cáo
    assert src["cik"] == "0001652044"
    assert src["valueBasis"] == "as-reported"


def test_sec_as_reported_vs_restated(companyfacts):
    """Mặc định lấy **số báo cáo gốc**; `restated=True` lấy bản công bố gần nhất."""
    as_reported = build_periods(companyfacts, restated=False)
    restated = build_periods(companyfacts, restated=True)

    def _by_id(payload):
        return {p["periodId"]: p for p in payload["periods"]}

    a = _by_id(as_reported)
    r = _by_id(restated)
    assert a["2023-FY"]["source"]["filedAt"] == "2024-01-31"
    assert r["2023-FY"]["source"]["filedAt"] == "2025-02-05"
    assert a["2023-FY"]["source"]["valueBasis"] == "as-reported"
    assert r["2023-FY"]["source"]["valueBasis"] == "as-restated"
    # Nhãn năm tài chính **không** đổi theo bản báo cáo (tránh gán nhầm "2025" cho kỳ 2023)
    assert set(a) == set(r) == {"2023-FY", "2024-FY", "2025-FY"}


def test_sec_selects_annual_10k_rows_only(companyfacts):
    """Chỉ nhận 10-K + kỳ ~365 ngày (bỏ qua 10-Q)."""
    rows = select_annual_rows(companyfacts, ("Assets",))
    for end, row in rows["Assets"].items():
        assert row.form == "10-K"
        assert row.start is None  # dòng dư sở


# ══════════════════════════════════════════════════════════════════════
# 3. API — nạp dữ liệu thật qua khối `source`
# ══════════════════════════════════════════════════════════════════════


@pytest.fixture()
def sec_offline(monkeypatch, companyfacts):
    """Chặn mọi gọi mạng: adapter SEC trả về fixture tĩnh."""
    from func.app.insight.sources import sec_edgar

    def _fake_fetch(cik, **kwargs):
        assert cik.strip().zfill(10) == "0001652044"
        return companyfacts

    monkeypatch.setattr(sec_edgar, "fetch_companyfacts", _fake_fetch)
    return companyfacts


@pytest.mark.django_db
def test_api_import_from_source_marks_real_data(sec_offline):
    """`POST /bctc/import` với `source` → nạp dữ liệu thật, `dataStatus = real`."""
    c = Client()
    base = "/api/v1/insight"
    r = c.post(
        f"{base}/bctc/import",
        data=json.dumps(
            {
                "orgTaxId": "CIK0001652044",
                "source": {"sourceId": "SEC_EDGAR_XBRL", "cik": "0001652044"},
            }
        ),
        content_type="application/json",
    )
    assert r.status_code == 200
    body = r.json()
    assert body["imported"] == 3
    assert body["dataStatus"] == "real"
    assert body["entityName"] == "Alphabet Inc."
    assert body["source"]["sourceId"] == "SEC_EDGAR_XBRL"

    r = c.post(
        f"{base}/periods",
        data=json.dumps({"orgTaxId": "CIK0001652044"}),
        content_type="application/json",
    )
    periods = {p["periodId"]: p for p in r.json()}
    assert set(periods) == {"2023-FY", "2024-FY", "2025-FY"}
    assert periods["2024-FY"]["dataStatus"] == "real"
    assert periods["2024-FY"]["source"]["filedAt"] == "2025-02-05"
    assert periods["2024-FY"]["source"]["accountingStandard"] == "US GAAP"


@pytest.mark.django_db
def test_api_dupont_matches_manual_computation_from_sec_values(sec_offline):
    """Đối chiếu đầu-cuối với số liệu 10-K thật, tự tính lại độc lập."""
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
        f"{base}/dupont",
        data=json.dumps({"orgTaxId": "CIK0001652044", "from": "2024-FY", "to": "2024-FY"}),
        content_type="application/json",
    )
    assert r.status_code == 200
    rows = r.json()
    assert len(rows) == 1
    row = rows[0]
    assert row["missing"] is False
    assert row["dataStatus"] == "real"

    f = ALPHABET_FY2024
    assert abs(row["profitMargin"] - f[Code.LNST] / f[Code.DT]) < 1e-12
    assert abs(row["assetTurnover"] - f[Code.DT] / f[Code.TS]) < 1e-12
    assert abs(row["equityMultiplier"] - f[Code.TS] / f[Code.VCSH]) < 1e-12
    assert abs(row["roe"] - f[Code.LNST] / f[Code.VCSH]) < 1e-12
    # Provenance đi kèm phải nêu mô hình + nguồn
    assert row["provenance"]["modelId"] == "DUPONT_3STEP"
    assert row["provenance"]["source"]
    assert row["source"]["sourceId"] == "SEC_EDGAR_XBRL"


@pytest.mark.django_db
def test_api_zscore_ground_truth_from_sec_values(sec_offline):
    """Z″ tính trên số 10-K thật + công bố mô hình đang dùng."""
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
        f"{base}/zscore",
        data=json.dumps({"orgTaxId": "CIK0001652044", "from": "2024-FY", "to": "2024-FY"}),
        content_type="application/json",
    )
    row = r.json()[0]
    f = ALPHABET_FY2024
    expected_z = (
        3.25
        + 6.56 * (f[Code.WC] / f[Code.TS])
        + 3.26 * (f[Code.LN_GIU_LAI] / f[Code.TS])
        + 6.72 * (f[Code.EBIT] / f[Code.TS])
        + 1.05 * (f[Code.VCSH] / f[Code.NO])
    )
    assert abs(row["z"] - expected_z) < 1e-9
    assert row["zone"] == "SAFE"
    assert row["vung"] == "An toàn"
    assert row["provenance"]["modelId"] == ALTMAN_Z_DOUBLE_PRIME_1995
    assert row["provenance"]["safeAbove"] == 2.6
    assert row["provenance"]["distressBelow"] == 1.1


@pytest.mark.django_db
def test_api_roic_ground_truth_from_sec_values(sec_offline):
    """ROIC theo Damodaran trên số 10-K thật (IC cuối kỳ, thuế hiệu dụng của kỳ)."""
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
        f"{base}/roic",
        data=json.dumps({"orgTaxId": "CIK0001652044", "from": "2024-FY", "to": "2024-FY"}),
        content_type="application/json",
    )
    row = r.json()[0]
    f = ALPHABET_FY2024
    ic = f[Code.VCSH] + f[Code.NO_DAI_HAN] + f[Code.NO_DAI_HAN_NH] - f[Code.TIEN]
    tax = f[Code.THUE] / f[Code.PBT]
    nopat = f[Code.EBIT] * (1 - tax)
    assert abs(row["investedCapital"] - ic) < 1e-3
    assert abs(row["nopat"] - nopat) < 1e-3
    assert abs(row["roicPct"] - nopat / ic * 100) < 1e-9
    assert row["provenance"]["modelId"] == "ROIC_DAMODARAN_2007"
    assert row["provenance"]["taxRateSource"] == "effective-from-period"


@pytest.mark.django_db
def test_api_import_from_source_rejects_unknown_source():
    """Nguồn không hỗ trợ ⇒ 400 với mã lỗi ổn định (không im lặng bỏ qua)."""
    c = Client()
    r = c.post(
        "/api/v1/insight/bctc/import",
        data=json.dumps({"orgTaxId": "X", "source": {"sourceId": "KHONG_CO"}}),
        content_type="application/json",
    )
    assert r.status_code == 400
    assert "SOURCE_UNSUPPORTED" in r.content.decode("utf-8")


@pytest.mark.django_db
def test_api_sources_endpoint_documents_provenance():
    """Danh mục nguồn phải công bố: chuẩn kế toán, đơn vị, tham số bắt buộc, giới hạn."""
    c = Client()
    r = c.get("/api/v1/insight/sources")
    assert r.status_code == 200
    payload = r.json()
    assert len(payload) >= 1
    src = next(s for s in payload if s["sourceId"] == "SEC_EDGAR_XBRL")
    assert src["accountingStandard"] == "US GAAP"
    assert src["currency"] == "USD"
    assert src["sourceReference"]
    assert src["licenseNote"]
    assert src["limitations"]
    assert any(p["name"] == "cik" and p["required"] for p in src["requiredParams"])


@pytest.mark.django_db
def test_home_pulse_stub_app_is_false_for_real_org(sec_offline):
    """Dữ liệu thật ⇒ `stubApp = false` (UI không được cảnh báo "stub")."""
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
        f"{base}/home-pulse",
        data=json.dumps({"orgTaxId": "CIK0001652044"}),
        content_type="application/json",
    )
    pulse = r.json()
    assert pulse["currentPeriod"] == "2025-FY"
    assert pulse["dataStatus"] == "real"
    assert pulse["stubApp"] is False
    assert pulse["roe"] is not None


# ══════════════════════════════════════════════════════════════════════
# 4. Dữ liệu demo — vẫn phải được đánh dấu là fixture (không lẫn với thật)
# ══════════════════════════════════════════════════════════════════════


@pytest.mark.django_db
def test_demo_seed_stays_marked_as_fixture():
    """Kỳ seed demo phải là `fixture` ⇒ `stubApp = true`."""
    c = Client()
    base = "/api/v1/insight"
    c.post(f"{base}/bctc/import-demo", data="{}", content_type="application/json")
    r = c.post(f"{base}/periods", data="{}", content_type="application/json")
    periods = r.json()
    assert any(p["dataStatus"] == "fixture" for p in periods)
    pulse = c.post(f"{base}/home-pulse", data="{}", content_type="application/json").json()
    assert pulse["stubApp"] is True
    assert pulse["dataStatus"] == "fixture"


def test_service_missing_period_returns_null_not_zero():
    """Service không được trả 0 cho kỳ thiếu dữ liệu."""
    svc = InsightService(persist_enabled=False)
    from func.dom.insight.period import PeriodFact

    f = PeriodFact("2099-Q1", {Code.DT: 0.0, Code.LNST: 0.0, Code.TS: 0.0, Code.VCSH: 0.0})
    row = svc._toDupont(f)
    assert row["roe"] is None
    assert row["missing"] is False
    assert row["metrics"]["roe"]["status"] == "ZERO_DENOMINATOR"
