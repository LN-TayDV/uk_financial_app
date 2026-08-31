"""Trinomial option tree — numpy (#445–450)."""
from __future__ import annotations

from dataclasses import dataclass

import numpy as np


@dataclass(frozen=True, slots=True)
class TrinomialProbabilities:
    up: float
    middle: float
    down: float


def trinomialDx(volatility: float, deltaTime: float) -> float:
    """#448 Δx = σ√(3Δt)"""
    return float(volatility * np.sqrt(3.0 * deltaTime))


def buildProbabilities(
    riskFreeRate: float,
    dividendYield: float,
    volatility: float,
    deltaTime: float,
) -> TrinomialProbabilities:
    dx = trinomialDx(volatility, deltaTime)
    nu = riskFreeRate - dividendYield - 0.5 * volatility * volatility
    sqrtDt = np.sqrt(deltaTime)
    term = (nu * deltaTime) / dx
    up = (0.5 + term + (volatility * sqrtDt) / (3.0 * dx)) / 3.0
    down = (0.5 - term - (volatility * sqrtDt) / (3.0 * dx)) / 3.0
    middle = 1.0 - up - down
    if up < 0 or down < 0 or middle < 0:
        raise ValueError("invalid trinomial probabilities")
    return TrinomialProbabilities(float(up), float(middle), float(down))


def nodeSpot(spot: float, dx: float, relativeStep: int) -> float:
    return float(spot * np.exp(dx * relativeStep))


def callPayoff(spot: float, strike: float) -> float:
    return float(max(spot - strike, 0.0))


def putPayoff(spot: float, strike: float) -> float:
    return float(max(strike - spot, 0.0))


def earlyExercisePremium(americanPrice: float, europeanPrice: float) -> float:
    return float(americanPrice - europeanPrice)


def _priceTree(
    spot: float,
    strike: float,
    riskFreeRate: float,
    dividendYield: float,
    volatility: float,
    timeToMaturity: float,
    steps: int,
    isCall: bool,
    american: bool,
) -> float:
    if steps < 2:
        raise ValueError("trinomial tree requires steps >= 2")
    dt = timeToMaturity / steps
    probs = buildProbabilities(riskFreeRate, dividendYield, volatility, dt)
    dx = trinomialDx(volatility, dt)
    disc = float(np.exp(-riskFreeRate * dt))
    maxNodes = 2 * steps + 1
    # values[j] at current time layer — index j = 0..maxNodes-1
    values = np.zeros(maxNodes, dtype=np.float64)
    for j in range(maxNodes):
        offset = j - steps
        price = nodeSpot(spot, dx, offset)
        values[j] = callPayoff(price, strike) if isCall else putPayoff(price, strike)

    for i in range(steps - 1, -1, -1):
        nextValues = values
        values = np.zeros(maxNodes, dtype=np.float64)
        for j in range(2 * i + 1):
            idx = steps - i + j
            cont = disc * (
                probs.up * nextValues[idx + 1]
                + probs.middle * nextValues[idx]
                + probs.down * nextValues[idx - 1]
            )
            if american:
                price = nodeSpot(spot, dx, j - i)
                intrinsic = callPayoff(price, strike) if isCall else putPayoff(price, strike)
                values[idx] = max(intrinsic, cont)
            else:
                values[idx] = cont
    return float(values[steps])


def trinomialAmericanCall(
    spot: float,
    strike: float,
    riskFreeRate: float,
    dividendYield: float,
    volatility: float,
    timeToMaturity: float,
    steps: int,
) -> float:
    return _priceTree(
        spot, strike, riskFreeRate, dividendYield, volatility, timeToMaturity, steps, True, True
    )


def trinomialAmericanPut(
    spot: float,
    strike: float,
    riskFreeRate: float,
    dividendYield: float,
    volatility: float,
    timeToMaturity: float,
    steps: int,
) -> float:
    return _priceTree(
        spot, strike, riskFreeRate, dividendYield, volatility, timeToMaturity, steps, False, True
    )


def trinomialEuropeanCall(
    spot: float,
    strike: float,
    riskFreeRate: float,
    dividendYield: float,
    volatility: float,
    timeToMaturity: float,
    steps: int,
) -> float:
    return _priceTree(
        spot, strike, riskFreeRate, dividendYield, volatility, timeToMaturity, steps, True, False
    )


def trinomialEuropeanPut(
    spot: float,
    strike: float,
    riskFreeRate: float,
    dividendYield: float,
    volatility: float,
    timeToMaturity: float,
    steps: int,
) -> float:
    return _priceTree(
        spot, strike, riskFreeRate, dividendYield, volatility, timeToMaturity, steps, False, False
    )


def trinomialUpProbability(
    riskFreeRate: float,
    dividendYield: float,
    volatility: float,
    deltaTime: float,
) -> float:
    return buildProbabilities(riskFreeRate, dividendYield, volatility, deltaTime).up
