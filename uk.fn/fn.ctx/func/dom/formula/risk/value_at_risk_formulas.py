"""ValueAtRiskFormulas — VaR / ES via ``native.risk_return`` + scipy.norm."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import risk_return as K


class ValueAtRiskFormulas:
    def __init__(self) -> None:
        raise TypeError("ValueAtRiskFormulas is a static utility class")

    @staticmethod
    def returnQuantileParametric(
        meanReturn: Decimal, stdDev: Decimal, zScore: Decimal
    ) -> Decimal:
        return B.dCall(K.valueAtRiskParametric, meanReturn, stdDev, zScore)

    @staticmethod
    def dollarValueAtRisk(
        portfolioValue: Decimal,
        meanReturn: Decimal,
        stdDev: Decimal,
        zScore: Decimal,
    ) -> Decimal:
        from func.dom.formula.eval.mathlib import dollarVar

        return B.d(
            dollarVar(float(portfolioValue), float(meanReturn), float(stdDev), float(zScore))
        )

    @staticmethod
    def expectedShortfallNormal(
        meanReturn: Decimal,
        stdDev: Decimal,
        zScore: Decimal,
        tailProbability: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.expectedShortfallNormal, meanReturn, stdDev, zScore, tailProbability
        )

    @staticmethod
    def dollarExpectedShortfall(
        portfolioValue: Decimal,
        meanReturn: Decimal,
        stdDev: Decimal,
        zScore: Decimal,
        tailProbability: Decimal,
    ) -> Decimal:
        esReturn = ValueAtRiskFormulas.expectedShortfallNormal(
            meanReturn, stdDev, zScore, tailProbability
        )
        loss = max(0.0, -float(esReturn))
        return B.d(float(portfolioValue) * loss)
