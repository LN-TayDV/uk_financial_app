"""StructuredProductFormulas — #286–295 via ``native.structured``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import bridge as B
from func.dom.formula.native import structured as K


class StructuredProductFormulas:
    def __init__(self) -> None:
        raise TypeError("StructuredProductFormulas is a static utility class")

    @staticmethod
    def weightedAverageCoupon(
        balances: Sequence[Decimal], couponRates: Sequence[Decimal]
    ) -> Decimal:
        try:
            return B.d(K.weightedAverageCoupon(B.fSeq(balances), B.fSeq(couponRates)))
        except ValueError as ex:
            raise FormulaErrors.arraysSameNonZeroLength() from ex

    @staticmethod
    def weightedAverageMaturity(
        balances: Sequence[Decimal], remainingTerms: Sequence[Decimal]
    ) -> Decimal:
        try:
            return B.d(K.weightedAverageMaturity(B.fSeq(balances), B.fSeq(remainingTerms)))
        except ValueError as ex:
            raise FormulaErrors.arraysSameNonZeroLength() from ex

    @staticmethod
    def poolFactor(currentBalance: Decimal, originalBalance: Decimal) -> Decimal:
        return B.dCall(K.poolFactor, currentBalance, originalBalance)

    @staticmethod
    def overcollateralizationRatio(
        collateralValue: Decimal, trancheNotional: Decimal
    ) -> Decimal:
        return B.dCall(K.overcollateralizationRatio, collateralValue, trancheNotional)

    @staticmethod
    def subordinationCreditEnhancement(
        juniorTrancheBalance: Decimal, totalPoolBalance: Decimal
    ) -> Decimal:
        return B.dCall(
            K.subordinationCreditEnhancement, juniorTrancheBalance, totalPoolBalance
        )

    @staticmethod
    def firstLossAllocation(
        poolLoss: Decimal, firstLossTrancheSize: Decimal
    ) -> Decimal:
        return B.dCall(K.firstLossAllocation, poolLoss, firstLossTrancheSize)

    @staticmethod
    def seniorTrancheLoss(
        poolLoss: Decimal, subordinatedTrancheSize: Decimal
    ) -> Decimal:
        return B.dCall(K.seniorTrancheLoss, poolLoss, subordinatedTrancheSize)

    @staticmethod
    def absYield(
        couponCashFlow: Decimal,
        principalAmortization: Decimal,
        tranchePrice: Decimal,
    ) -> Decimal:
        return B.dCall(K.absYield, couponCashFlow, principalAmortization, tranchePrice)

    @staticmethod
    def cprFromSingleMonthlyMortality(singleMonthlyMortality: Decimal) -> Decimal:
        return B.dCall(K.cprFromSingleMonthlyMortality, singleMonthlyMortality)

    @staticmethod
    def annualizedDefaultRateFromMonthly(monthlyDefaultRate: Decimal) -> Decimal:
        return B.dCall(K.annualizedDefaultRateFromMonthly, monthlyDefaultRate)
