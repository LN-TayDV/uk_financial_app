"""ApvScenarioOverlay — Java record port."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors


@dataclass(frozen=True)
class ApvScenarioOverlay:
    unleveredFreeCashFlows: Sequence[Decimal]
    unleveredCostOfCapital: Decimal
    shieldAndDistressDiscountRate: Decimal
    directDistressCostFraction: Decimal = Decimal(0)
    indirectDistressCostPv: Decimal = Decimal(0)

    def __post_init__(self):
        if self.unleveredFreeCashFlows is None or len(self.unleveredFreeCashFlows) == 0:
            raise FormulaErrors.unleveredFreeCashFlowsRequired()
