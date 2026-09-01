"""CapitalStructureScenarioInput — Java record port."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Optional

from func.dom.formula.formula_errors import FormulaErrors


@dataclass(frozen=True)
class CapitalStructureScenarioInput:
    ebit: Decimal
    firmValue: Decimal
    sharesOutstanding: Decimal
    sharePrice: Decimal
    costOfDebt: Decimal
    taxRate: Decimal
    preferredDividends: Decimal
    riskFreeRate: Decimal
    unleveredBeta: Decimal
    marketReturn: Decimal
    ebitda: Optional[Decimal] = None

    def __post_init__(self):
        if self.firmValue is None or self.firmValue <= 0:
            raise FormulaErrors.firmValueMustBePositive()
        if self.sharesOutstanding is None or self.sharesOutstanding <= 0:
            raise FormulaErrors.sharesOutstandingMustBePositive()

    @staticmethod
    def of(ebit, firmValue, sharesOutstanding, sharePrice, costOfDebt, taxRate, riskFreeRate, unleveredBeta,
           marketReturn):
        return CapitalStructureScenarioInput(
            ebit, firmValue, sharesOutstanding, sharePrice, costOfDebt, taxRate,
            Decimal(0), riskFreeRate, unleveredBeta, marketReturn, None)
