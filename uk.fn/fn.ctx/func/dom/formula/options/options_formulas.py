"""OptionsFormulas — #106–112, #364–375 via ``native.options``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import options as K


class OptionsFormulas:
    def __init__(self) -> None:
        raise TypeError("OptionsFormulas is a static utility class")

    @staticmethod
    def callPayoff(spot: Decimal, strike: Decimal) -> Decimal:
        return B.dCall(K.callPayoff, spot, strike)

    @staticmethod
    def putPayoff(spot: Decimal, strike: Decimal) -> Decimal:
        return B.dCall(K.putPayoff, spot, strike)

    @staticmethod
    def callProfit(payoff: Decimal, premium: Decimal) -> Decimal:
        return B.dCall(K.callProfit, payoff, premium)

    @staticmethod
    def putProfit(payoff: Decimal, premium: Decimal) -> Decimal:
        return B.dCall(K.putProfit, payoff, premium)

    @staticmethod
    def putCallParityResidual(
        callPrice: Decimal,
        putPrice: Decimal,
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        periods: int,
    ) -> Decimal:
        return B.dCall(
            K.putCallParityResidual, callPrice, putPrice, spot, strike, riskFreeRate, periods
        )

    @staticmethod
    def binomialCallOneStep(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        upFactor: Decimal,
        downFactor: Decimal,
        riskNeutralProb: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.binomialCallOneStep,
            spot,
            strike,
            riskFreeRate,
            upFactor,
            downFactor,
            riskNeutralProb,
        )

    @staticmethod
    def blackScholesCall(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
        dividendYield: Decimal | None = None,
    ) -> Decimal:
        q = 0.0 if dividendYield is None else float(dividendYield)
        return B.d(
            K.blackScholesCall(
                float(spot),
                float(strike),
                float(riskFreeRate),
                float(timeToMaturity),
                float(volatility),
                q,
            )
        )

    @staticmethod
    def blackScholesD1(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        dividendYield: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.blackScholesD1,
            spot,
            strike,
            riskFreeRate,
            dividendYield,
            timeToMaturity,
            volatility,
        )

    @staticmethod
    def putCallParityCallPrice(
        putPrice: Decimal,
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        periods: int,
    ) -> Decimal:
        return B.dCall(K.putCallParityCallPrice, putPrice, spot, strike, riskFreeRate, periods)

    @staticmethod
    def putCallParityPutPrice(
        callPrice: Decimal,
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        periods: int,
    ) -> Decimal:
        return B.dCall(K.putCallParityPutPrice, callPrice, spot, strike, riskFreeRate, periods)

    @staticmethod
    def forwardPriceDiscrete(spot: Decimal, riskFreeRate: Decimal, periods: int) -> Decimal:
        return B.dCall(K.forwardPriceDiscrete, spot, riskFreeRate, periods)

    @staticmethod
    def forwardPriceContinuous(
        spot: Decimal, riskFreeRate: Decimal, time: Decimal
    ) -> Decimal:
        return B.dCall(K.forwardPriceContinuous, spot, riskFreeRate, time)

    @staticmethod
    def blackScholesPut(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
        dividendYield: Decimal | None = None,
    ) -> Decimal:
        q = 0.0 if dividendYield is None else float(dividendYield)
        return B.d(
            K.blackScholesPut(
                float(spot),
                float(strike),
                float(riskFreeRate),
                float(timeToMaturity),
                float(volatility),
                q,
            )
        )

    @staticmethod
    def callDelta(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
        dividendYield: Decimal | None = None,
    ) -> Decimal:
        q = 0.0 if dividendYield is None else float(dividendYield)
        return B.d(
            K.callDelta(
                float(spot),
                float(strike),
                float(riskFreeRate),
                float(timeToMaturity),
                float(volatility),
                q,
            )
        )

    @staticmethod
    def putDelta(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
        dividendYield: Decimal | None = None,
    ) -> Decimal:
        q = 0.0 if dividendYield is None else float(dividendYield)
        return B.d(
            K.putDelta(
                float(spot),
                float(strike),
                float(riskFreeRate),
                float(timeToMaturity),
                float(volatility),
                q,
            )
        )

    @staticmethod
    def gamma(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
        dividendYield: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.gamma, spot, strike, riskFreeRate, timeToMaturity, volatility, dividendYield
        )

    @staticmethod
    def vega(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
        dividendYield: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.vega, spot, strike, riskFreeRate, timeToMaturity, volatility, dividendYield
        )

    @staticmethod
    def callTheta(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
        dividendYield: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.callTheta, spot, strike, riskFreeRate, timeToMaturity, volatility, dividendYield
        )

    @staticmethod
    def callRho(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
        dividendYield: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.callRho, spot, strike, riskFreeRate, timeToMaturity, volatility, dividendYield
        )

    @staticmethod
    def putRho(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
        dividendYield: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.putRho, spot, strike, riskFreeRate, timeToMaturity, volatility, dividendYield
        )
