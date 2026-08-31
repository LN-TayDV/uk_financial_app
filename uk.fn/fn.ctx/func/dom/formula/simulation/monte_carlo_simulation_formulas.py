"""MonteCarloSimulationFormulas — #266–275 via ``native.monte_carlo``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import bridge as B
from func.dom.formula.native import monte_carlo as K


class MonteCarloSimulationFormulas:
    def __init__(self) -> None:
        raise TypeError("MonteCarloSimulationFormulas is a static utility class")

    @staticmethod
    def geometricBrownianTerminalPrice(
        spot: Decimal,
        drift: Decimal,
        volatility: Decimal,
        timeHorizon: Decimal,
        standardNormalDraw: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.geometricBrownianTerminalPrice,
            spot,
            drift,
            volatility,
            timeHorizon,
            standardNormalDraw,
        )

    @staticmethod
    def monteCarloValueAtRisk(
        portfolioValue: Decimal,
        meanReturn: Decimal,
        volatility: Decimal,
        timeHorizon: Decimal,
        confidenceLevel: float,
        simulations: int,
        seed: int,
    ) -> Decimal:
        return B.d(
            K.monteCarloValueAtRisk(
                float(portfolioValue),
                float(meanReturn),
                float(volatility),
                float(timeHorizon),
                confidenceLevel,
                simulations,
                seed,
            )
        )

    @staticmethod
    def monteCarloExpectedShortfall(
        portfolioValue: Decimal,
        meanReturn: Decimal,
        volatility: Decimal,
        timeHorizon: Decimal,
        confidenceLevel: float,
        simulations: int,
        seed: int,
    ) -> Decimal:
        return B.d(
            K.monteCarloExpectedShortfall(
                float(portfolioValue),
                float(meanReturn),
                float(volatility),
                float(timeHorizon),
                confidenceLevel,
                simulations,
                seed,
            )
        )

    @staticmethod
    def stressScenarioPnL(
        portfolioValue: Decimal, scenarioReturnShock: Decimal
    ) -> Decimal:
        return B.dCall(K.stressScenarioPnL, portfolioValue, scenarioReturnShock)

    @staticmethod
    def multiFactorStressPnL(
        sensitivities: Sequence[Decimal], shocks: Sequence[Decimal]
    ) -> Decimal:
        try:
            return B.d(K.multiFactorStressPnL(B.fSeq(sensitivities), B.fSeq(shocks)))
        except ValueError as ex:
            raise FormulaErrors.sensitivitiesShocksLengthMismatch() from ex

    @staticmethod
    def reverseStressLossRatio(loss: Decimal, regulatoryCapital: Decimal) -> Decimal:
        return B.dCall(K.reverseStressLossRatio, loss, regulatoryCapital)

    @staticmethod
    def boxMullerStandardNormal(uniform1: float, uniform2: float) -> Decimal:
        return B.d(K.boxMullerStandardNormal(uniform1, uniform2))

    @staticmethod
    def cornishFisherQuantile(
        z: Decimal, skewness: Decimal, excessKurtosis: Decimal
    ) -> Decimal:
        return B.dCall(K.cornishFisherQuantile, z, skewness, excessKurtosis)

    @staticmethod
    def durationGapStressLoss(
        modifiedDuration: Decimal, rateShock: Decimal, marketValue: Decimal
    ) -> Decimal:
        return B.dCall(K.durationGapStressLoss, modifiedDuration, rateShock, marketValue)

    @staticmethod
    def liquidityStressLoss(
        marketValue: Decimal, additionalHaircut: Decimal
    ) -> Decimal:
        return B.dCall(K.liquidityStressLoss, marketValue, additionalHaircut)

    @staticmethod
    def cornishFisherDollarVaR(
        portfolioValue: Decimal,
        meanReturn: Decimal,
        stdDev: Decimal,
        zScore: Decimal,
        skewness: Decimal,
        excessKurtosis: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.cornishFisherDollarVaR,
            portfolioValue,
            meanReturn,
            stdDev,
            zScore,
            skewness,
            excessKurtosis,
        )
