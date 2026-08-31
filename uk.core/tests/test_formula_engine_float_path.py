"""Golden: CS / portfolio scenario engines — native float end-to-end."""
from __future__ import annotations

from decimal import Decimal

import pytest

from func.dom.formula.capitalstructure.capital_structure_scenario_engine import (
    CapitalStructureScenarioEngine,
)
from func.dom.formula.capitalstructure.capital_structure_scenario_input import (
    CapitalStructureScenarioInput,
)
from func.dom.formula.capitalstructure.financing_plan import FinancingPlan
from func.dom.formula.native import cs_scenario as Cs
from func.dom.formula.native import portfolio_scenario as Ps
from func.dom.formula.scenario.portfolio_scenario_engine import (
    PortfolioScenarioEngine,
)
from func.dom.formula.scenario.portfolio_scenario_input import PortfolioScenarioInput


def _bd(v) -> Decimal:
    return Decimal(str(v))


def test_cs_evaluate_at_debt_native_and_engine():
    raw = Cs.evaluateAtDebt(
        ebit=200,
        firmValue=1000,
        sharesOutstanding=100,
        sharePrice=10,
        costOfDebt=0.06,
        taxRate=0.25,
        preferredDividends=0,
        riskFreeRate=0.03,
        unleveredBeta=1.0,
        marketReturn=0.10,
        targetDebt=400,
        baselineDebt=200,
        ebitda=250,
    )
    assert raw.equity == pytest.approx(600.0)
    assert raw.debtWeight == pytest.approx(0.4)
    assert raw.wacc > 0
    assert raw.eps > 0
    assert raw.debtToEbitda == pytest.approx(400 / 250)

    inp = CapitalStructureScenarioInput(
        _bd(200),
        _bd(1000),
        _bd(100),
        _bd(10),
        _bd("0.06"),
        _bd("0.25"),
        _bd(0),
        _bd("0.03"),
        _bd(1),
        _bd("0.10"),
        _bd(250),
    )
    res = CapitalStructureScenarioEngine.evaluateAtDebt(inp, _bd(400), _bd(200), 0, "t")
    assert float(res.equity) == pytest.approx(raw.equity, abs=1e-6)
    assert float(res.wacc) == pytest.approx(raw.wacc, abs=1e-6)

    sweep = CapitalStructureScenarioEngine.debtCapitalScenarios(
        inp, _bd(200), [_bd(0), _bd(200), _bd(400)]
    )
    assert len(sweep) == 3
    best = CapitalStructureScenarioEngine.findMinimumWaccScenario(
        inp, _bd(200), [_bd(0), _bd(200), _bd(400)]
    )
    assert best.wacc == min(s.wacc for s in sweep)


def test_cs_compare_financing_plans():
    cmp = CapitalStructureScenarioEngine.compareFinancingPlans(
        _bd(100),
        _bd("0.25"),
        FinancingPlan.of("A", _bd(10), _bd(50)),
        FinancingPlan.of("B", _bd(20), _bd(40)),
    )
    assert cmp.higherEpsPlanAtCurrentEbit in ("A", "B")
    assert float(cmp.ebitIndifference) != 0


def test_portfolio_evaluate_at_weights_native_and_engine():
    cov = [[0.04, 0.01], [0.01, 0.09]]
    raw = Ps.evaluateAtWeights(
        currentWeights=[0.5, 0.5],
        expectedReturns=[0.10, 0.14],
        covarianceMatrix=cov,
        assetStdDevs=[0.2, 0.3],
        assetBetas=[1.0, 1.2],
        riskFreeRate=0.02,
        portfolioValue=1_000_000,
        zScoreForVar=1.65,
        weights=[0.6, 0.4],
    )
    assert raw.expectedReturn == pytest.approx(0.6 * 0.10 + 0.4 * 0.14, abs=1e-12)
    assert raw.stdDev > 0
    assert len(raw.rebalanceTrades) == 2

    inp = PortfolioScenarioInput(
        [_bd("0.5"), _bd("0.5")],
        [_bd("0.10"), _bd("0.14")],
        [[_bd("0.04"), _bd("0.01")], [_bd("0.01"), _bd("0.09")]],
        [_bd("0.2"), _bd("0.3")],
        [_bd(1), _bd("1.2")],
        _bd("0.02"),
        _bd(1_000_000),
        _bd("1.65"),
    )
    res = PortfolioScenarioEngine.evaluateAtWeights(inp, [_bd("0.6"), _bd("0.4")], 0, "w")
    assert float(res.expectedReturn) == pytest.approx(raw.expectedReturn, abs=1e-6)
    assert float(res.stdDev) == pytest.approx(raw.stdDev, abs=1e-6)

    gmvp = PortfolioScenarioEngine.rebalanceToGlobalMinimumVariance(inp)
    assert abs(sum(float(w) for w in gmvp.weights) - 1.0) < 1e-6

    shocks = PortfolioScenarioEngine.returnStressScenarios(inp, [_bd("-0.05"), _bd("0.05")])
    assert len(shocks) == 2
    vol = PortfolioScenarioEngine.volatilityStressScenario(inp, _bd(2))
    assert float(vol.stdDev) > float(res.stdDev)
