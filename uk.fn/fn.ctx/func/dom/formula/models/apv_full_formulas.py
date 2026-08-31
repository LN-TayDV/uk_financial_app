"""ApvFullFormulas — #439–444 via ``native.apv`` dCall."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import apv as K
from func.dom.formula.native import bridge as B


class ApvFullFormulas:
    def __init__(self) -> None:
        raise TypeError("ApvFullFormulas is a static utility class")

    @staticmethod
    def adjustedPresentValueFull(
        unleveredCostOfCapital: Decimal,
        unleveredFreeCashFlows: Sequence[Decimal],
        interestExpenseByPeriod: Sequence[Decimal],
        taxRate: Decimal,
        distressProbabilities: Sequence[Decimal],
        distressCosts: Sequence[Decimal],
        discountRateForShieldsAndDistress: Decimal,
    ) -> Decimal:
        try:
            return B.dCall(
                K.adjustedPresentValueFull,
                unleveredCostOfCapital,
                unleveredFreeCashFlows,
                interestExpenseByPeriod,
                taxRate,
                distressProbabilities,
                distressCosts,
                discountRateForShieldsAndDistress,
            )
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def presentValueInterestTaxShieldSchedule(
        interestExpenseByPeriod: Sequence[Decimal],
        taxRate: Decimal,
        discountRate: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.presentValueInterestTaxShieldSchedule,
            interestExpenseByPeriod,
            taxRate,
            discountRate,
        )

    @staticmethod
    def presentValueDistressCostSchedule(
        distressProbabilities: Sequence[Decimal],
        distressCosts: Sequence[Decimal],
        discountRate: Decimal,
    ) -> Decimal:
        try:
            return B.dCall(
                K.presentValueDistressCostSchedule,
                distressProbabilities,
                distressCosts,
                discountRate,
            )
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def distressProbabilityFromInterestCoverage(interestCoverageRatio: Decimal) -> Decimal:
        return B.dCall(K.distressProbabilityFromInterestCoverage, interestCoverageRatio)

    @staticmethod
    def directBankruptcyCost(firmValue: Decimal, directCostFraction: Decimal) -> Decimal:
        return B.dCall(K.directBankruptcyCost, firmValue, directCostFraction)

    @staticmethod
    def adjustedPresentValueWithIndirectDistress(
        baseApv: Decimal,
        indirectDistressCostPv: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.adjustedPresentValueWithIndirectDistress, baseApv, indirectDistressCostPv
        )
