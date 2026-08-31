"""Golden: APV capital-structure scenario engine — native float path (#491–495)."""
from __future__ import annotations

from decimal import Decimal

import pytest

from func.dom.formula.capitalstructure.capital_structure_scenario_input import (
    CapitalStructureScenarioInput,
)
from func.dom.formula.native import apv as Apv
from func.dom.formula.native import apv_scenario as ApvSc
from func.dom.formula.scenario.apv_capital_structure_scenario_engine import (
    ApvCapitalStructureScenarioEngine,
)
from func.dom.formula.scenario.apv_scenario_overlay import ApvScenarioOverlay
from func.dom.formula.scenario.finance_scenario_engine import FinanceScenarioEngine
from func.dom.formula.scenario.portfolio_scenario_input import PortfolioScenarioInput


def _bd(v) -> Decimal:
    return Decimal(str(v))


def test_compute_apv_metrics_matches_apv_full():
    ufcf = [100.0, 100.0, 100.0]
    m = ApvSc.computeApvMetrics(
        ebit=200,
        firmValue=1000,
        costOfDebt=0.08,
        taxRate=0.2,
        debt=100,
        unleveredFreeCashFlows=ufcf,
        unleveredCostOfCapital=0.10,
        shieldAndDistressDiscountRate=0.10,
        directDistressCostFraction=0.05,
        indirectDistressCostPv=10.0,
    )
    assert m.apvFull > 0
    assert m.netApvAfterIndirect == pytest.approx(m.apvFull - 10.0, abs=1e-9)
    assert m.pvTaxShield > 0


def test_apv_engine_sweep_and_max():
    inp = CapitalStructureScenarioInput(
        _bd(200),
        _bd(1000),
        _bd(100),
        _bd(10),
        _bd("0.08"),
        _bd("0.2"),
        _bd(0),
        _bd("0.03"),
        _bd(1),
        _bd("0.10"),
        _bd(250),
    )
    overlay = ApvScenarioOverlay(
        [_bd(100), _bd(100), _bd(100)],
        _bd("0.10"),
        _bd("0.10"),
        _bd("0.05"),
        _bd(0),
    )
    levels = [_bd(0), _bd(100), _bd(200), _bd(400)]
    sweep = ApvCapitalStructureScenarioEngine.apvDebtCapitalScenarios(
        inp, _bd(100), levels, overlay
    )
    assert len(sweep) == 4
    assert all(s.apvFull is not None for s in sweep)

    best = ApvCapitalStructureScenarioEngine.findMaximumApvScenario(
        inp, _bd(100), levels, overlay
    )
    nativeIdx = ApvSc.findMaximumApvIndex(
        200, 1000, 0.08, 0.2, [0, 100, 200, 400], [100, 100, 100], 0.10, 0.10, 0.05
    )
    assert best.scenarioIndex == nativeIdx
    assert float(best.debt) == pytest.approx([0, 100, 200, 400][nativeIdx])

    # Ranking parity with apvDebtSweep vector
    values = Apv.apvDebtSweep(0.10, [100, 100, 100], 0.08, 0.2, [0, 100, 200, 400], 1000, 200, 0.10, 0.05)
    assert nativeIdx == max(range(len(values)), key=lambda i: values[i])


def test_finance_scenario_compare_rebalance():
    port = PortfolioScenarioInput(
        [_bd("0.5"), _bd("0.5")],
        [_bd("0.10"), _bd("0.14")],
        [[_bd("0.04"), _bd("0.01")], [_bd("0.01"), _bd("0.09")]],
        [_bd("0.2"), _bd("0.3")],
        [_bd(1), _bd("1.2")],
        _bd("0.02"),
        _bd(1_000_000),
    )
    cmp = FinanceScenarioEngine.compareRebalanceStrategies(port)
    assert cmp.higherSharpeStrategy in ("tangency", "gmvp")
    assert float(cmp.tangencyRebalance.sharpeRatio) >= float(cmp.gmvpRebalance.sharpeRatio) or cmp.higherSharpeStrategy == "gmvp"
