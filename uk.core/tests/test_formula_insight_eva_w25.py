"""W2.5: insight ROIC/EVA via #141/#142 equals stub 0.1115 path."""
from __future__ import annotations

from func.app.insight.insight_app_service import (
    WACC_STUB,
    InsightService,
    PeriodFact,
    _waccInput,
)


def test_wacc_input_defaults_to_stub_decimal():
    w = _waccInput()
    assert abs(w - WACC_STUB) < 1e-9 or abs(w - 0.1115) < 1e-9


def test_to_roic_eva_matches_stub_capital_charge():
    svc = InsightService(persist_enabled=False)
    # EBIT / IC chosen so NOPAT and ROIC are defined; WACC input = stub or fixture 11.15%
    f = PeriodFact(
        "2026-Q2",
        {
            "EBIT": 100.0,
            "IC": 1000.0,
            "VCSH": 600.0,
            "NO": 500.0,
            "TIEN": 100.0,
        },
    )
    # Force IC path via explicit IC
    f.statements["IC"] = 1000.0
    row = svc._toRoic(f)
    assert row["missing"] is False
    wacc = _waccInput()
    nopat = 100.0 * (1 - 0.20)
    assert abs(row["nopat"] - nopat) < 1e-9
    assert abs(row["roicPct"] - (nopat / 1000.0) * 100) < 1e-9
    capital_charge = wacc * 1000.0
    assert abs(row["eva"] - (nopat - capital_charge)) < 1e-6
    assert abs(row["spreadPct"] - ((nopat / 1000.0) - wacc) * 100) < 1e-6
    assert abs(row["waccPct"] - wacc * 100) < 1e-9
