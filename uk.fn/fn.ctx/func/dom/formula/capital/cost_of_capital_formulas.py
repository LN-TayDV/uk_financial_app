"""CostOfCapitalFormulas — #83–90 via ``native.capital``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import capital as K


class CostOfCapitalFormulas:
    def __init__(self) -> None:
        raise TypeError("CostOfCapitalFormulas is a static utility class")

    @staticmethod
    def costOfDebt(interest: Decimal, marketValueDebt: Decimal) -> Decimal:
        return B.dCall(K.costOfDebt, interest, marketValueDebt)

    @staticmethod
    def afterTaxCostOfDebt(costOfDebt: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.afterTaxCostOfDebt, costOfDebt, taxRate)

    @staticmethod
    def costOfPreferred(preferredDividend: Decimal, preferredPrice: Decimal) -> Decimal:
        return B.dCall(K.costOfPreferred, preferredDividend, preferredPrice)

    @staticmethod
    def costOfEquityDdm(dividend1: Decimal, price0: Decimal, growth: Decimal) -> Decimal:
        return B.dCall(K.costOfEquityDdm, dividend1, price0, growth)

    @staticmethod
    def costOfEquityCapm(riskFree: Decimal, beta: Decimal, marketReturn: Decimal) -> Decimal:
        return B.dCall(K.capmExpectedReturn, riskFree, beta, marketReturn)

    @staticmethod
    def weightedAverageCostOfCapital(
        weightDebt: Decimal,
        costDebt: Decimal,
        taxRate: Decimal,
        weightPreferred: Decimal,
        costPreferred: Decimal,
        weightEquity: Decimal,
        costEquity: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.wacc,
            weightDebt,
            costDebt,
            taxRate,
            weightPreferred,
            costPreferred,
            weightEquity,
            costEquity,
        )

    @staticmethod
    def unleveredBeta(leveredBeta: Decimal, taxRate: Decimal, debtToEquity: Decimal) -> Decimal:
        return B.dCall(K.unleveredBeta, leveredBeta, taxRate, debtToEquity)

    @staticmethod
    def leveredBeta(unleveredBeta: Decimal, taxRate: Decimal, debtToEquity: Decimal) -> Decimal:
        return B.dCall(K.leveredBeta, unleveredBeta, taxRate, debtToEquity)
