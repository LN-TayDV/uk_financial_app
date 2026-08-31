"""CapitalBudgetingFormulas — #62–70 via ``native.budgeting`` dCall."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import bridge as B
from func.dom.formula.native import budgeting as Bud


class CapitalBudgetingFormulas:
    def __init__(self) -> None:
        raise TypeError("CapitalBudgetingFormulas is a static utility class")

    @staticmethod
    def netPresentValue(rate: Decimal, cashFlows: Sequence[Decimal]) -> Decimal:
        return B.dCall(Bud.npv, rate, cashFlows)

    @staticmethod
    def internalRateOfReturn(cashFlows: Sequence[Decimal]) -> Decimal:
        if len(cashFlows) < 2:
            raise FormulaErrors.irrRequiresTwoCashFlows()
        return B.dCall(Bud.irr, cashFlows)

    @staticmethod
    def internalRateOfReturnAnalytic(cashFlows: Sequence[Decimal]) -> Decimal:
        return CapitalBudgetingFormulas.internalRateOfReturn(cashFlows)

    @staticmethod
    def modifiedInternalRateOfReturn(
        cashFlows: Sequence[Decimal],
        financeRate: Decimal,
        reinvestRate: Decimal,
        periods: int,
    ) -> Decimal:
        return B.dCall(Bud.mirr, cashFlows, financeRate, reinvestRate, periods)

    @staticmethod
    def profitabilityIndex(rate: Decimal, cashFlows: Sequence[Decimal]) -> Decimal:
        return B.dCall(Bud.profitabilityIndex, rate, cashFlows)

    @staticmethod
    def paybackPeriod(cashFlows: Sequence[Decimal]) -> Decimal:
        return B.dCall(Bud.paybackPeriod, cashFlows)

    @staticmethod
    def discountedPaybackPeriod(rate: Decimal, cashFlows: Sequence[Decimal]) -> Decimal:
        return B.dCall(Bud.discountedPaybackPeriod, rate, cashFlows)

    @staticmethod
    def incrementalCashFlow(
        withProject: Sequence[Decimal], withoutProject: Sequence[Decimal]
    ) -> list[Decimal]:
        try:
            return B.dCallList(Bud.incrementalCashFlow, withProject, withoutProject)
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def incrementalCashFlowTotal(
        withProject: Sequence[Decimal], withoutProject: Sequence[Decimal]
    ) -> Decimal:
        try:
            return B.dCall(Bud.incrementalCashFlowTotal, withProject, withoutProject)
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def equivalentAnnualCost(npv: Decimal, rate: Decimal, periods: int) -> Decimal:
        return B.dCall(Bud.equivalentAnnualCost, npv, rate, periods)
