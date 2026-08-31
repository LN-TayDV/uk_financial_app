"""NumPy/Pandas formula core — signatures camelCase; golden vs textbook NPV."""
from __future__ import annotations

from decimal import Decimal

import numpy as np
import pytest

from func.dom.formula.corporate_finance_formula_service import getService
from func.dom.formula.eval.mathlib import (
    blackScholesCall,
    gordonGrowth,
    irr,
    npv,
    npvBatch,
)
from func.dom.formula.eval.period_frame import lastRatio, periodsFrame
from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.linear_algebra import LinearAlgebra


def test_npv_numpy_vector_golden():
    v = npv(0.10, [-100, 60, 60])
    assert abs(v - 4.132) < 0.01
    assert "numpy" in np.__name__ or np.__version__


def test_npv_batch_matches_scalar():
    rates = [0.08, 0.10, 0.12]
    cf = [-100.0, 60.0, 60.0]
    batch = npvBatch(rates, cf)
    for r, b in zip(rates, batch):
        assert abs(b - npv(r, cf)) < 1e-9


def test_irr_two_period():
    # -100, 110 → 10%
    assert abs(irr([-100, 110]) - 0.10) < 1e-6


def test_finance_math_npv_and_normal_cdf():
    d = FinanceMath.npv(Decimal("0.1"), [Decimal("-100"), Decimal("60"), Decimal("60")])
    assert abs(float(d) - 4.132) < 0.01
    assert abs(float(FinanceMath.normalCdf(Decimal("0"))) - 0.5) < 1e-6


def test_linear_algebra_invert_identity():
    eye = [[Decimal("1"), Decimal("0")], [Decimal("0"), Decimal("1")]]
    inv = LinearAlgebra.invert(eye)
    assert float(inv[0][0]) == pytest.approx(1.0)
    assert float(inv[1][1]) == pytest.approx(1.0)


def test_period_frame_last_ratio():
    df = periodsFrame(
        ["2025-Q1", "2025-Q2"],
        {"ni": [10.0, 18.5], "equity": [100.0, 100.0]},
    )
    assert lastRatio(df, "ni", "equity") == pytest.approx(0.185)


def test_evaluate_62_and_30_via_service():
    svc = getService()
    r62 = svc.evaluate(
        {"formulaNumber": 62, "params": {"rate": 0.1}, "cashFlows": [-100, 60, 60]}
    )
    assert r62["ok"] is True
    assert abs(float(r62["result"]) - 4.132) < 0.01

    # CFO DuPont #30
    pm = 0.8 * 0.88 * 0.1165
    r30 = svc.evaluate(
        {
            "formulaNumber": 30,
            "params": {
                "profitMargin": pm,
                "assetTurnover": 0.92,
                "equityMultiplier": 2.45,
            },
        }
    )
    assert r30["ok"] is True
    assert abs(float(r30["result"]) * 100 - 18.5) < 0.05


def test_black_scholes_and_gordon_smoke():
    assert gordonGrowth(2, 0.10, 0.04) == pytest.approx(2 / 0.06)
    call = blackScholesCall(100, 100, 0.05, 1.0, 0.2, 0.0)
    assert 5.0 < call < 15.0
