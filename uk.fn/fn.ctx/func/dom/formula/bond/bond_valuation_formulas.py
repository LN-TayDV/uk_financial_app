"""BondValuationFormulas — #45–52 via ``native.bond``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.native import bond as K
from func.dom.formula.native import bridge as B


class BondValuationFormulas:
    def __init__(self) -> None:
        raise TypeError("BondValuationFormulas is a static utility class")

    @staticmethod
    def couponPayment(couponRate: Decimal, faceValue: Decimal) -> Decimal:
        return B.dCall(K.couponPayment, couponRate, faceValue)

    @staticmethod
    def bondPrice(
        couponPerPeriod: Decimal, faceValue: Decimal, ytm: Decimal, periods: int
    ) -> Decimal:
        return B.dCall(K.bondPrice, couponPerPeriod, faceValue, ytm, periods)

    @staticmethod
    def currentYield(annualCoupon: Decimal, bondPrice: Decimal) -> Decimal:
        return B.dCall(K.currentYield, annualCoupon, bondPrice)

    @staticmethod
    def yieldToMaturity(
        couponPerPeriod: Decimal,
        faceValue: Decimal,
        marketPrice: Decimal,
        periods: int,
    ) -> Decimal:
        return FinanceMath.round(
            B.dCall(K.yieldToMaturity, couponPerPeriod, faceValue, marketPrice, periods)
        )

    @staticmethod
    def capitalGainYield(ytm: Decimal, currentYield: Decimal) -> Decimal:
        return B.dCall(K.capitalGainYield, ytm, currentYield)

    @staticmethod
    def macaulayDuration(cashFlows: Sequence[Decimal], ytm: Decimal) -> Decimal:
        return B.dCall(K.macaulayDuration, cashFlows, ytm)

    @staticmethod
    def modifiedDuration(macaulayDuration: Decimal, ytm: Decimal) -> Decimal:
        return B.dCall(K.modifiedDuration, macaulayDuration, ytm)

    @staticmethod
    def convexity(
        cashFlows: Sequence[Decimal], ytm: Decimal, bondPrice: Decimal
    ) -> Decimal:
        return B.dCall(K.convexity, cashFlows, ytm, bondPrice)

    @staticmethod
    def couponCashFlows(
        couponPerPeriod: Decimal, faceValue: Decimal, periods: int
    ) -> list[Decimal]:
        return B.dCallList(K.couponCashFlows, couponPerPeriod, faceValue, periods)

    @staticmethod
    def approximatePercentPriceChange(
        modifiedDuration: Decimal, convexity: Decimal, yieldChange: Decimal
    ) -> Decimal:
        return B.dCall(
            K.approximatePercentPriceChange, modifiedDuration, convexity, yieldChange
        )

    @staticmethod
    def moneyDuration(modifiedDuration: Decimal, bondPrice: Decimal) -> Decimal:
        return B.dCall(K.moneyDuration, modifiedDuration, bondPrice)

    @staticmethod
    def priceValueOfBasisPoint(moneyDuration: Decimal) -> Decimal:
        return B.dCall(K.priceValueOfBasisPoint, moneyDuration)

    @staticmethod
    def onePeriodForwardRate(spotRate1: Decimal, spotRate2: Decimal) -> Decimal:
        return B.dCall(K.onePeriodForwardRate, spotRate1, spotRate2)

    @staticmethod
    def creditSpread(ytm: Decimal, benchmarkYield: Decimal) -> Decimal:
        return B.dCall(K.creditSpread, ytm, benchmarkYield)

    @staticmethod
    def bondPriceSemiannualUs(
        annualCouponRate: Decimal,
        faceValue: Decimal,
        annualYtm: Decimal,
        yearsToMaturity: int,
    ) -> Decimal:
        return B.dCall(
            K.bondPriceSemiannualUs,
            annualCouponRate,
            faceValue,
            annualYtm,
            yearsToMaturity,
        )
