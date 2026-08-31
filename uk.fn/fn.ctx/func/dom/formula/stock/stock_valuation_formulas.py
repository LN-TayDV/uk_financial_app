"""StockValuationFormulas — Gordon / DDM via ``native.stock``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.native import bridge as B
from func.dom.formula.native import stock as K


class StockValuationFormulas:
    def __init__(self) -> None:
        raise TypeError("StockValuationFormulas is a static utility class")

    @staticmethod
    def gordonGrowthPrice(dividend1: Decimal, requiredReturn: Decimal, growth: Decimal) -> Decimal:
        FinanceMath.requireRateGreaterThanGrowth(requiredReturn, growth, "k", "g")
        return B.dCall(K.gordonGrowthPrice, dividend1, requiredReturn, growth)

    @staticmethod
    def nextDividend(dividend0: Decimal, growth: Decimal) -> Decimal:
        return B.dCall(K.nextDividend, dividend0, growth)

    @staticmethod
    def dividendYield(dividend1: Decimal, price0: Decimal) -> Decimal:
        return B.dCall(K.dividendYield, dividend1, price0)

    @staticmethod
    def capitalGainYield(growth: Decimal) -> Decimal:
        return B.dCall(K.capitalGainYield, growth)

    @staticmethod
    def totalReturn(dividendYield: Decimal, capitalGainYield: Decimal) -> Decimal:
        return B.dCall(K.totalReturn, dividendYield, capitalGainYield)

    @staticmethod
    def requiredReturnFromDdm(dividend1: Decimal, price0: Decimal, growth: Decimal) -> Decimal:
        return B.dCall(K.requiredReturnFromDdm, dividend1, price0, growth)

    @staticmethod
    def sustainableGrowth(roe: Decimal, retentionRatio: Decimal) -> Decimal:
        return B.dCall(K.sustainableGrowth, roe, retentionRatio)

    @staticmethod
    def retentionRatio(dividendPayoutRatio: Decimal) -> Decimal:
        return B.dCall(K.retentionRatio, dividendPayoutRatio)

    @staticmethod
    def dividendPayoutRatio(dividends: Decimal, netIncome: Decimal) -> Decimal:
        return B.dCall(K.dividendPayoutRatio, dividends, netIncome)

    @staticmethod
    def residualIncomeEquityValue(
        beginningBookValue: Decimal,
        requiredReturn: Decimal,
        residualIncomes: Sequence[Decimal],
    ) -> Decimal:
        return B.d(
            K.residualIncomeEquityValue(
                float(beginningBookValue), float(requiredReturn), B.fSeq(residualIncomes)
            )
        )
