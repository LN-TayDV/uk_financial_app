"""Golden: capital-structure scenario kernels + VaR façade + portfolio stress helpers."""
from __future__ import annotations

from decimal import Decimal

import pytest

from func.dom.formula.capitalstructure.capital_structure_analysis_formulas import (
    CapitalStructureAnalysisFormulas,
)
from func.dom.formula.native import scenario as Sc
from func.dom.formula.risk.value_at_risk_formulas import ValueAtRiskFormulas
from func.dom.formula.scenario.portfolio_scenario_engine import (
    PortfolioScenarioEngine,
)
from func.dom.formula.scenario.rebalance_trade import RebalanceTrade


def _bd(v) -> Decimal:
    return Decimal(str(v))


def test_cs_wacc_mm_and_distress():
    wacc = Sc.waccDebtEquity(40, 60, 0.06, 0.12, 0.25)
    # 0.4*0.06*0.75 + 0.6*0.12 = 0.018 + 0.072 = 0.09
    assert wacc == pytest.approx(0.09, abs=1e-12)

    re = Sc.modiglianiMillerCostOfEquityWithTaxes(0.10, 0.05, 1.0, 0.2)
    assert re == pytest.approx(0.10 + 1.0 * (0.10 - 0.05) * 0.8, abs=1e-12)

    assert Sc.distressProbability(100, 0) == pytest.approx(0.03)
    assert Sc.distressProbability(50, 100) == pytest.approx(0.35)  # coverage 0.5

    assert float(
        CapitalStructureAnalysisFormulas.debtWeight(_bd(40), _bd(60))
    ) == pytest.approx(0.4)


def test_wacc_at_debt_level_and_grid():
    w = Sc.waccAtDebtLevel(1000, 400, 0.06, 0.25, 0.03, 1.0, 0.10)
    assert 0 < w < 0.2
    grid = Sc.ebitStressGrid(100, [0.8, 1.0, 1.2])
    assert grid == pytest.approx([80.0, 100.0, 120.0])
    apv = Sc.apvBatch([1000, 1000], 0.2, [0, 100])
    assert apv == pytest.approx([1000.0, 1020.0])


def test_var_facade_and_portfolio_helpers():
    var = ValueAtRiskFormulas.dollarValueAtRisk(
        _bd(1_000_000), _bd("0.01"), _bd("0.02"), _bd("1.65")
    )
    assert float(var) == pytest.approx(23000.0, abs=1e-4)

    cov = Sc.scaleCovariance([[0.04, 0.01], [0.01, 0.09]], 2.0)
    assert cov[0][0] == pytest.approx(0.16)
    assert cov[0][1] == pytest.approx(0.04)

    trades = [
        RebalanceTrade(0, _bd("0.5"), _bd("0.6"), _bd("0.1"), _bd(100)),
        RebalanceTrade(1, _bd("0.5"), _bd("0.4"), _bd("-0.1"), _bd(100)),
    ]
    assert float(PortfolioScenarioEngine.totalRebalanceNotional(trades)) == pytest.approx(200)
    assert float(
        PortfolioScenarioEngine.rebalanceTurnoverRatio(trades, _bd(1000))
    ) == pytest.approx(0.1)
