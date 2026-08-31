"""CFO-001 P0: evaluate(#30) DuPont ROE parity with BA canonical ~18.5%."""
from __future__ import annotations

from func.dom.formula.corporate_finance_formula_service import getService


def test_evaluate_formula_30_dupont_roe_canonical():
    # 2026-Q2 drivers (BA §10): 0.80 × 0.88 × 11.65% × 0.92 × 2.45 ≈ 18.5%
    profit_margin = 0.8 * 0.88 * 0.1165
    r = getService().evaluate(
        {
            "formulaNumber": 30,
            "params": {
                "profitMargin": profit_margin,
                "assetTurnover": 0.92,
                "equityMultiplier": 2.45,
            },
        }
    )
    assert r["ok"] is True
    assert r["supported"] is True
    assert r["formulaNumber"] == 30
    assert abs(float(r["result"]) - 0.184864064) < 1e-6
    assert abs(float(r["result"]) * 100 - 18.5) < 0.05
