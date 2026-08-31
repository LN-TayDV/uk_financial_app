"""PortfolioScenarioResult — Java record port."""
from __future__ import annotations
from dataclasses import dataclass
from decimal import Decimal
from typing import Optional, Sequence, Tuple
from func.dom.formula.scenario.rebalance_trade import RebalanceTrade

@dataclass(frozen=True, slots=True)
class PortfolioScenarioResult:
    scenarioIndex: int
    label: str
    weights: Tuple[Decimal, ...]
    expectedReturn: Decimal
    stdDev: Decimal
    sharpeRatio: Decimal
    portfolioBeta: Decimal
    dollarVar: Decimal
    herfindahlIndex: Decimal
    effectiveBets: Decimal
    diversificationRatio: Decimal
    rebalanceTrades: Tuple[RebalanceTrade, ...]
