"""Unit tests for ffr.dom.risk (DG-04 Risk Management)."""
from __future__ import annotations

from decimal import Decimal

import pytest

from ffr.dom.risk.confidence_level import ConfidenceLevel
from ffr.dom.risk.risk_decomposition import RiskDecomposition
from ffr.dom.risk.risk_limit import RiskLimit
from ffr.dom.risk.risk_limit_type import RiskLimitType
from ffr.dom.risk.risk_measure import RiskMeasure, RiskMeasureStatus
from ffr.dom.risk.risk_type import RiskType
from ffr.dom.risk.var import VaR
from ffr.dom.risk.var_method import VaRMethod


def test_confidence_level_allowed_and_rejected():
    assert ConfidenceLevel("0.95").value() == Decimal("0.95")
    with pytest.raises(ValueError):
        ConfidenceLevel("0.80")  # not in {0.90,0.95,0.99}


def test_var_requires_non_negative():
    v = VaR("v-1", "m-1", Decimal(1000), "1D", VaRMethod.HISTORICAL, varPct=Decimal("0.05"))
    assert v.varValue == Decimal(1000)
    with pytest.raises(ValueError):
        VaR("v-1", "m-1", Decimal(-1), "1D", VaRMethod.PARAMETRIC)


def test_risk_limit_threshold_positive_and_breach():
    with pytest.raises(ValueError):
        RiskLimit("l-1", "pf-1", RiskLimitType.VAR_LIMIT, Decimal(0))

    lim = RiskLimit("l-1", "pf-1", RiskLimitType.VAR_LIMIT, Decimal(1000))
    assert lim.breached is False
    lim.check(Decimal(1500), "2026-06-30")
    assert lim.breached is True
    assert lim.breachAt == "2026-06-30"


def test_risk_decomposition_invariant():
    d = RiskDecomposition("d-1", "pf-1", "2026-06-30", Decimal(15), Decimal(10), Decimal(5))
    assert d.totalRisk == Decimal(15)
    with pytest.raises(ValueError):  # BR-R03 violated
        RiskDecomposition("d-1", "pf-1", "2026-06-30", Decimal(15), Decimal(10), Decimal(6))


def test_risk_measure_var_requires_confidence():
    rm = RiskMeasure("m-1", "pf-1", "2026-06-30", RiskType.VAR, VaRMethod.HISTORICAL)
    with pytest.raises(ValueError):  # VAR without confidenceLevel
        rm.complete(Decimal(1000))
    rm2 = RiskMeasure(
        "m-2", "pf-1", "2026-06-30", RiskType.VAR, VaRMethod.HISTORICAL,
        confidenceLevel=ConfidenceLevel("0.95"),
    )
    rm2.complete(Decimal(1000))
    assert rm2.status is RiskMeasureStatus.COMPLETED
    assert rm2.value == Decimal(1000)


def test_risk_measure_stale_only_from_completed():
    rm = RiskMeasure("m-1", "pf-1", "2026-06-30", RiskType.VOLATILITY, VaRMethod.PARAMETRIC)
    with pytest.raises(ValueError):
        rm.stale()  # still CALCULATING
    rm.complete(Decimal("0.2"))
    rm.stale()
    assert rm.status is RiskMeasureStatus.STALE