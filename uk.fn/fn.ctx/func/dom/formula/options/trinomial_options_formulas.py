"""TrinomialOptionsFormulas — #445–450 via ``native.trinomial``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import bridge as B
from func.dom.formula.native import trinomial as K


class TrinomialOptionsFormulas:
    def __init__(self) -> None:
        raise TypeError("TrinomialOptionsFormulas is a static utility class")

    @staticmethod
    def trinomialAmericanCall(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        dividendYield: Decimal,
        volatility: Decimal,
        timeToMaturity: Decimal,
        steps: int,
    ) -> Decimal:
        return TrinomialOptionsFormulas._tree(
            K.trinomialAmericanCall,
            spot,
            strike,
            riskFreeRate,
            dividendYield,
            volatility,
            timeToMaturity,
            steps,
        )

    @staticmethod
    def trinomialAmericanPut(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        dividendYield: Decimal,
        volatility: Decimal,
        timeToMaturity: Decimal,
        steps: int,
    ) -> Decimal:
        return TrinomialOptionsFormulas._tree(
            K.trinomialAmericanPut,
            spot,
            strike,
            riskFreeRate,
            dividendYield,
            volatility,
            timeToMaturity,
            steps,
        )

    @staticmethod
    def trinomialEuropeanCall(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        dividendYield: Decimal,
        volatility: Decimal,
        timeToMaturity: Decimal,
        steps: int,
    ) -> Decimal:
        return TrinomialOptionsFormulas._tree(
            K.trinomialEuropeanCall,
            spot,
            strike,
            riskFreeRate,
            dividendYield,
            volatility,
            timeToMaturity,
            steps,
        )

    @staticmethod
    def trinomialEuropeanPut(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        dividendYield: Decimal,
        volatility: Decimal,
        timeToMaturity: Decimal,
        steps: int,
    ) -> Decimal:
        return TrinomialOptionsFormulas._tree(
            K.trinomialEuropeanPut,
            spot,
            strike,
            riskFreeRate,
            dividendYield,
            volatility,
            timeToMaturity,
            steps,
        )

    @staticmethod
    def trinomialDx(volatility: Decimal, deltaTime: Decimal) -> Decimal:
        return B.dCall(K.trinomialDx, volatility, deltaTime)

    @staticmethod
    def trinomialUpProbability(
        riskFreeRate: Decimal,
        dividendYield: Decimal,
        volatility: Decimal,
        deltaTime: Decimal,
    ) -> Decimal:
        try:
            return B.dCall(
                K.trinomialUpProbability, riskFreeRate, dividendYield, volatility, deltaTime
            )
        except ValueError as ex:
            raise FormulaErrors.invalidTrinomialProbabilities() from ex

    @staticmethod
    def earlyExercisePremium(americanPrice: Decimal, europeanPrice: Decimal) -> Decimal:
        return B.dCall(K.earlyExercisePremium, americanPrice, europeanPrice)

    @staticmethod
    def _tree(fn, spot, strike, riskFreeRate, dividendYield, volatility, timeToMaturity, steps):
        try:
            return B.d(
                fn(
                    float(spot),
                    float(strike),
                    float(riskFreeRate),
                    float(dividendYield),
                    float(volatility),
                    float(timeToMaturity),
                    steps,
                )
            )
        except ValueError as ex:
            msg = str(ex).lower()
            if "steps" in msg:
                raise FormulaErrors.trinomialTreeRequiresSteps(2) from ex
            if "probabilities" in msg:
                raise FormulaErrors.invalidTrinomialProbabilities() from ex
            raise
