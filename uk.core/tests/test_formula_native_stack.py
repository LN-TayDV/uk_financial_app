"""Python-native formula stack — scipy / numpy-financial / pandas statements."""
from __future__ import annotations

from decimal import Decimal

import numpy as np
import pytest

from func.dom.formula.native import irr, mirr, normCdf, npv, npvBatch
from func.dom.formula.native.optimize_frontier import minVarianceWeights
from func.dom.formula.native.statements import dupontRoe, nwcSeries
from func.dom.formula.native.stats_tools import linregress
from func.dom.formula.portfolio.efficient_frontier_formulas import (
    EfficientFrontierFormulas,
)
from func.dom.formula.risk.risk_return_formulas import RiskReturnFormulas


def test_npv_numpy_financial_golden():
    assert abs(npv(0.10, [-100, 60, 60]) - 4.132) < 0.01


def test_irr_and_mirr():
    assert abs(irr([-100, 110]) - 0.10) < 1e-6
    # -100, +60, +60 — finance=reinvest=10%
    r = mirr([-100, 60, 60], 0.10, 0.10)
    assert 0.0 < r < 0.5


def test_npv_batch_and_norm():
    batch = npvBatch([0.1], [-100, 60, 60])
    assert abs(batch[0] - npv(0.1, [-100, 60, 60])) < 1e-9
    assert abs(float(normCdf(0.0)) - 0.5) < 1e-9


def test_linregress_and_dupont():
    r = linregress([1, 2, 3, 4], [2, 4, 6, 8])
    assert abs(r.slope - 2.0) < 1e-9
    assert abs(dupontRoe(0.1, 1.5, 2.0) - 0.3) < 1e-12
    nwc = nwcSeries([100, 120], [40, 50])
    assert list(nwc) == pytest.approx([60.0, 70.0])


def test_regression_slope_via_formulas():
    slope = RiskReturnFormulas.regressionSlope(
        [Decimal("1"), Decimal("2"), Decimal("3")],
        [Decimal("2"), Decimal("4"), Decimal("6")],
    )
    assert abs(float(slope) - 2.0) < 1e-9


def test_gmvp_numeric_matches_closed_form():
    cov = [
        [Decimal("0.04"), Decimal("0.01")],
        [Decimal("0.01"), Decimal("0.09")],
    ]
    closed = EfficientFrontierFormulas.globalMinimumVarianceWeights(cov)
    numeric = EfficientFrontierFormulas.globalMinimumVarianceWeightsNumeric(cov)
    assert abs(float(closed[0]) - float(numeric[0])) < 1e-4
    assert abs(sum(float(w) for w in numeric) - 1.0) < 1e-6
    # long-only still sums to 1
    lo = minVarianceWeights([[0.04, 0.01], [0.01, 0.09]], longOnly=True)
    assert abs(sum(lo) - 1.0) < 1e-6
    assert all(w >= -1e-9 for w in lo)
    assert np.__version__
