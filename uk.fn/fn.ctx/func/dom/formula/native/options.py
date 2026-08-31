"""Options / BSM kernels — scipy.norm (#106–112, #364–375)."""
from __future__ import annotations

import numpy as np

from func.dom.formula.native.distributions import normCdf, normPdf


def callPayoff(spot: float, strike: float) -> float:
    return float(max(spot - strike, 0.0))


def putPayoff(spot: float, strike: float) -> float:
    return float(max(strike - spot, 0.0))


def callProfit(payoff: float, premium: float) -> float:
    return float(payoff - premium)


def putProfit(payoff: float, premium: float) -> float:
    return float(payoff - premium)


def presentValueDiscrete(amount: float, rate: float, periods: int) -> float:
    return float(amount / np.power(1.0 + rate, periods))


def putCallParityResidual(
    callPrice: float,
    putPrice: float,
    spot: float,
    strike: float,
    riskFreeRate: float,
    periods: int,
) -> float:
    pvStrike = presentValueDiscrete(strike, riskFreeRate, periods)
    return float(callPrice + pvStrike - putPrice - spot)


def binomialCallOneStep(
    spot: float,
    strike: float,
    riskFreeRate: float,
    upFactor: float,
    downFactor: float,
    riskNeutralProb: float,
) -> float:
    cu = callPayoff(spot * upFactor, strike)
    cd = callPayoff(spot * downFactor, strike)
    expected = riskNeutralProb * cu + (1.0 - riskNeutralProb) * cd
    return float(expected / (1.0 + riskFreeRate))


def blackScholesD1(
    spot: float,
    strike: float,
    riskFreeRate: float,
    dividendYield: float,
    timeToMaturity: float,
    volatility: float,
) -> float:
    lnSk = np.log(spot / strike)
    halfVolSq = 0.5 * volatility * volatility
    drift = (riskFreeRate - dividendYield + halfVolSq) * timeToMaturity
    denom = volatility * np.sqrt(timeToMaturity)
    return float((lnSk + drift) / denom)


def blackScholesCall(
    spot: float,
    strike: float,
    riskFreeRate: float,
    timeToMaturity: float,
    volatility: float,
    dividendYield: float = 0.0,
) -> float:
    if timeToMaturity <= 0 or volatility <= 0:
        return float(
            max(
                0.0,
                spot * np.exp(-dividendYield * timeToMaturity)
                - strike * np.exp(-riskFreeRate * timeToMaturity),
            )
        )
    d1 = blackScholesD1(
        spot, strike, riskFreeRate, dividendYield, timeToMaturity, volatility
    )
    d2 = d1 - volatility * np.sqrt(timeToMaturity)
    return float(
        spot * np.exp(-dividendYield * timeToMaturity) * float(normCdf(d1))
        - strike * np.exp(-riskFreeRate * timeToMaturity) * float(normCdf(d2))
    )


def blackScholesPut(
    spot: float,
    strike: float,
    riskFreeRate: float,
    timeToMaturity: float,
    volatility: float,
    dividendYield: float = 0.0,
) -> float:
    call = blackScholesCall(
        spot, strike, riskFreeRate, timeToMaturity, volatility, dividendYield
    )
    discountedSpot = spot * np.exp(-dividendYield * timeToMaturity)
    discountedStrike = strike * np.exp(-riskFreeRate * timeToMaturity)
    return float(call + discountedStrike - discountedSpot)


def putCallParityCallPrice(
    putPrice: float, spot: float, strike: float, riskFreeRate: float, periods: int
) -> float:
    return float(putPrice + spot - presentValueDiscrete(strike, riskFreeRate, periods))


def putCallParityPutPrice(
    callPrice: float, spot: float, strike: float, riskFreeRate: float, periods: int
) -> float:
    return float(callPrice + presentValueDiscrete(strike, riskFreeRate, periods) - spot)


def forwardPriceDiscrete(spot: float, riskFreeRate: float, periods: int) -> float:
    return float(spot * np.power(1.0 + riskFreeRate, periods))


def forwardPriceContinuous(spot: float, riskFreeRate: float, time: float) -> float:
    return float(spot * np.exp(riskFreeRate * time))


def callDelta(
    spot: float,
    strike: float,
    riskFreeRate: float,
    timeToMaturity: float,
    volatility: float,
    dividendYield: float = 0.0,
) -> float:
    d1 = blackScholesD1(
        spot, strike, riskFreeRate, dividendYield, timeToMaturity, volatility
    )
    return float(np.exp(-dividendYield * timeToMaturity) * float(normCdf(d1)))


def putDelta(
    spot: float,
    strike: float,
    riskFreeRate: float,
    timeToMaturity: float,
    volatility: float,
    dividendYield: float = 0.0,
) -> float:
    return float(
        callDelta(spot, strike, riskFreeRate, timeToMaturity, volatility, dividendYield)
        - np.exp(-dividendYield * timeToMaturity)
    )


def gamma(
    spot: float,
    strike: float,
    riskFreeRate: float,
    timeToMaturity: float,
    volatility: float,
    dividendYield: float,
) -> float:
    d1 = blackScholesD1(
        spot, strike, riskFreeRate, dividendYield, timeToMaturity, volatility
    )
    return float(
        np.exp(-dividendYield * timeToMaturity)
        * float(normPdf(d1))
        / (spot * volatility * np.sqrt(timeToMaturity))
    )


def vega(
    spot: float,
    strike: float,
    riskFreeRate: float,
    timeToMaturity: float,
    volatility: float,
    dividendYield: float,
) -> float:
    d1 = blackScholesD1(
        spot, strike, riskFreeRate, dividendYield, timeToMaturity, volatility
    )
    return float(
        spot
        * np.exp(-dividendYield * timeToMaturity)
        * float(normPdf(d1))
        * np.sqrt(timeToMaturity)
    )


def callTheta(
    spot: float,
    strike: float,
    riskFreeRate: float,
    timeToMaturity: float,
    volatility: float,
    dividendYield: float,
) -> float:
    d1 = blackScholesD1(
        spot, strike, riskFreeRate, dividendYield, timeToMaturity, volatility
    )
    d2 = d1 - volatility * np.sqrt(timeToMaturity)
    discountedSpot = spot * np.exp(-dividendYield * timeToMaturity)
    discountedStrike = strike * np.exp(-riskFreeRate * timeToMaturity)
    term1 = -(
        discountedSpot
        * float(normPdf(d1))
        * volatility
        / (2.0 * np.sqrt(timeToMaturity))
    )
    term2 = dividendYield * discountedSpot * float(normCdf(d1))
    term3 = riskFreeRate * discountedStrike * float(normCdf(d2))
    return float(term1 - term2 - term3)


def callRho(
    spot: float,
    strike: float,
    riskFreeRate: float,
    timeToMaturity: float,
    volatility: float,
    dividendYield: float,
) -> float:
    d1 = blackScholesD1(
        spot, strike, riskFreeRate, dividendYield, timeToMaturity, volatility
    )
    d2 = d1 - volatility * np.sqrt(timeToMaturity)
    return float(
        strike
        * timeToMaturity
        * np.exp(-riskFreeRate * timeToMaturity)
        * float(normCdf(d2))
    )


def putRho(
    spot: float,
    strike: float,
    riskFreeRate: float,
    timeToMaturity: float,
    volatility: float,
    dividendYield: float,
) -> float:
    d1 = blackScholesD1(
        spot, strike, riskFreeRate, dividendYield, timeToMaturity, volatility
    )
    d2 = d1 - volatility * np.sqrt(timeToMaturity)
    return float(
        -(
            strike
            * timeToMaturity
            * np.exp(-riskFreeRate * timeToMaturity)
            * float(normCdf(-d2))
        )
    )
