"""TimeValueOfMoneyFormulas — #31–44 via ``native.tvm``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.native import bridge as B
from func.dom.formula.native import tvm as K


class TimeValueOfMoneyFormulas:
    def __init__(self) -> None:
        raise TypeError("TimeValueOfMoneyFormulas is a static utility class")

    @staticmethod
    def futureValue(presentValue: Decimal, rate: Decimal, periods: int) -> Decimal:
        return B.dCall(K.futureValue, presentValue, rate, periods)

    @staticmethod
    def presentValue(futureValue: Decimal, rate: Decimal, periods: int) -> Decimal:
        return B.dCall(K.presentValue, futureValue, rate, periods)

    @staticmethod
    def rateFromFvPv(futureValue: Decimal, presentValue: Decimal, periods: int) -> Decimal:
        return B.dCall(K.rateFromFvPv, futureValue, presentValue, periods)

    @staticmethod
    def periodsFromFvPv(futureValue: Decimal, presentValue: Decimal, rate: Decimal) -> Decimal:
        return B.dCall(K.periodsFromFvPv, futureValue, presentValue, rate)

    @staticmethod
    def futureValueAnnuity(payment: Decimal, rate: Decimal, periods: int) -> Decimal:
        return B.dCall(K.futureValueAnnuity, payment, rate, periods)

    @staticmethod
    def presentValueAnnuity(payment: Decimal, rate: Decimal, periods: int) -> Decimal:
        return B.dCall(K.presentValueAnnuity, payment, rate, periods)

    @staticmethod
    def futureValueAnnuityDue(payment: Decimal, rate: Decimal, periods: int) -> Decimal:
        return B.dCall(K.futureValueAnnuityDue, payment, rate, periods)

    @staticmethod
    def presentValueAnnuityDue(payment: Decimal, rate: Decimal, periods: int) -> Decimal:
        return B.dCall(K.presentValueAnnuityDue, payment, rate, periods)

    @staticmethod
    def presentValuePerpetuity(cashFlow: Decimal, rate: Decimal) -> Decimal:
        return B.dCall(K.presentValuePerpetuity, cashFlow, rate)

    @staticmethod
    def presentValueGrowingPerpetuity(
        cashFlow1: Decimal, rate: Decimal, growth: Decimal
    ) -> Decimal:
        FinanceMath.requireRateGreaterThanGrowth(rate, growth, "r", "g")
        return B.dCall(K.presentValueGrowingPerpetuity, cashFlow1, rate, growth)

    @staticmethod
    def presentValueGrowingAnnuity(
        payment: Decimal,
        rate: Decimal,
        growth: Decimal,
        periods: int,
    ) -> Decimal:
        FinanceMath.requireRateGreaterThanGrowth(rate, growth, "r", "g")
        return B.dCall(K.presentValueGrowingAnnuity, payment, rate, growth, periods)

    @staticmethod
    def effectiveAnnualRate(apr: Decimal, compoundingPerYear: int) -> Decimal:
        return B.dCall(K.effectiveAnnualRate, apr, compoundingPerYear)

    @staticmethod
    def annualPercentageRate(ear: Decimal, compoundingPerYear: int) -> Decimal:
        return B.dCall(K.annualPercentageRate, ear, compoundingPerYear)

    @staticmethod
    def futureValueContinuousCompounding(
        presentValue: Decimal, rate: Decimal, time: Decimal
    ) -> Decimal:
        return B.dCall(K.futureValueContinuousCompounding, presentValue, rate, time)

    @staticmethod
    def presentValueContinuousCompounding(
        futureValue: Decimal, rate: Decimal, time: Decimal
    ) -> Decimal:
        return B.dCall(K.presentValueContinuousCompounding, futureValue, rate, time)

    @staticmethod
    def requiredReturnForGoal(
        presentValue: Decimal, futureGoal: Decimal, periods: int
    ) -> Decimal:
        return TimeValueOfMoneyFormulas.rateFromFvPv(futureGoal, presentValue, periods)

    @staticmethod
    def requiredPeriodicContribution(
        futureGoal: Decimal, rate: Decimal, periods: int
    ) -> Decimal:
        return B.dCall(K.requiredPeriodicContribution, futureGoal, rate, periods)

    @staticmethod
    def sustainableWithdrawal(
        portfolioValue: Decimal, rate: Decimal, periods: int
    ) -> Decimal:
        return B.dCall(K.sustainableWithdrawal, portfolioValue, rate, periods)

    @staticmethod
    def taxEquivalentYield(taxFreeYield: Decimal, marginalTaxRate: Decimal) -> Decimal:
        return B.dCall(K.taxEquivalentYield, taxFreeYield, marginalTaxRate)

    @staticmethod
    def afterTaxReturn(preTaxReturn: Decimal, marginalTaxRate: Decimal) -> Decimal:
        return B.dCall(K.afterTaxReturn, preTaxReturn, marginalTaxRate)
