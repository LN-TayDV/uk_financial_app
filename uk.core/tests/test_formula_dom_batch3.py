"""Smoke tests for formula DOM batch3 (scenario / cashflow / capital structure)."""
from __future__ import annotations

from decimal import Decimal

import pathsetup

pathsetup.setup()

from func.dom.formula.capitalstructure.capital_structure_analysis_formulas import (
    CapitalStructureAnalysisFormulas,
)
from func.dom.formula.cashflow.cash_flow_management_formulas import (
    CashFlowManagementFormulas,
)
from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.scenario.portfolio_scenario_engine import PortfolioScenarioEngine
from func.dom.formula.scenario.rebalance_trade import RebalanceTrade


def test_portfolio_scenario_total_rebalance_notional_smoke():
    trades = [
        RebalanceTrade(0, FinanceMath.bd("0.50"), FinanceMath.bd("0.60"), FinanceMath.bd("0.10"), FinanceMath.bd(100)),
        RebalanceTrade(1, FinanceMath.bd("0.50"), FinanceMath.bd("0.40"), FinanceMath.bd("-0.10"), FinanceMath.bd(100)),
    ]
    notional = PortfolioScenarioEngine.totalRebalanceNotional(trades)
    assert isinstance(notional, Decimal)
    assert notional == FinanceMath.bd(200)

    turnover = PortfolioScenarioEngine.rebalanceTurnoverRatio(trades, FinanceMath.bd(1000))
    assert abs(float(turnover) - 0.1) < 1e-9


def test_cashflow_miller_orr_spread_known_value():
    spread = CashFlowManagementFormulas.millerOrrSpread(
        FinanceMath.bd(100),
        FinanceMath.bd(400),
        FinanceMath.bd("0.10"),
    )
    assert isinstance(spread, Decimal)
    assert abs(float(spread) - 200.8298850246509) < 1e-4


def test_capital_structure_mm_prop_ii_with_taxes():
    # Ru=0.12, Rd=0.06, D/E=1, T=0.25 → Re = 0.12 + 1*(0.12-0.06)*(1-0.25) = 0.165
    re = CapitalStructureAnalysisFormulas.modiglianiMillerCostOfEquityWithTaxes(
        FinanceMath.bd("0.12"),
        FinanceMath.bd("0.06"),
        FinanceMath.bd(1),
        FinanceMath.bd("0.25"),
    )
    assert isinstance(re, Decimal)
    assert abs(float(re) - 0.165) < 1e-9
