"""Monte Carlo / stress kernels — numpy (#266–275)."""
from __future__ import annotations

from typing import Sequence

import numpy as np


def geometricBrownianTerminalPrice(
    spot: float,
    drift: float,
    volatility: float,
    timeHorizon: float,
    standardNormalDraw: float,
) -> float:
    halfVar = 0.5 * volatility * volatility
    exponent = (drift - halfVar) * timeHorizon + volatility * np.sqrt(timeHorizon) * standardNormalDraw
    return float(spot * np.exp(exponent))


def simulatePortfolioLosses(
    portfolioValue: float,
    meanReturn: float,
    volatility: float,
    timeHorizon: float,
    simulations: int,
    seed: int,
) -> np.ndarray:
    rng = np.random.default_rng(seed)
    z = rng.standard_normal(simulations)
    terminal = portfolioValue * np.exp(
        (meanReturn - 0.5 * volatility * volatility) * timeHorizon
        + volatility * np.sqrt(timeHorizon) * z
    )
    return portfolioValue - terminal


def monteCarloValueAtRisk(
    portfolioValue: float,
    meanReturn: float,
    volatility: float,
    timeHorizon: float,
    confidenceLevel: float,
    simulations: int,
    seed: int,
) -> float:
    losses = simulatePortfolioLosses(
        portfolioValue, meanReturn, volatility, timeHorizon, simulations, seed
    )
    lossesSorted = np.sort(losses)[::-1]
    index = int(np.floor((1.0 - confidenceLevel) * simulations))
    index = min(max(index, 0), simulations - 1)
    return float(max(0.0, lossesSorted[index]))


def monteCarloExpectedShortfall(
    portfolioValue: float,
    meanReturn: float,
    volatility: float,
    timeHorizon: float,
    confidenceLevel: float,
    simulations: int,
    seed: int,
) -> float:
    losses = simulatePortfolioLosses(
        portfolioValue, meanReturn, volatility, timeHorizon, simulations, seed
    )
    lossesSorted = np.sort(losses)[::-1]
    tailCount = max(1, int(np.floor((1.0 - confidenceLevel) * simulations)))
    tail = np.maximum(lossesSorted[:tailCount], 0.0)
    return float(np.mean(tail))


def stressScenarioPnL(portfolioValue: float, scenarioReturnShock: float) -> float:
    return float(portfolioValue * scenarioReturnShock)


def multiFactorStressPnL(sensitivities: Sequence[float], shocks: Sequence[float]) -> float:
    s = np.asarray(sensitivities, dtype=np.float64)
    z = np.asarray(shocks, dtype=np.float64)
    if s.shape != z.shape:
        raise ValueError("array length mismatch")
    return float(s @ z)


def reverseStressLossRatio(loss: float, regulatoryCapital: float) -> float:
    return float(loss / regulatoryCapital)


def boxMullerStandardNormal(uniform1: float, uniform2: float) -> float:
    u1 = max(uniform1, 1e-12)
    return float(np.sqrt(-2.0 * np.log(u1)) * np.cos(2.0 * np.pi * uniform2))


def cornishFisherQuantile(z: float, skewness: float, excessKurtosis: float) -> float:
    z2 = z * z
    z3 = z2 * z
    term1 = z + skewness * (z2 - 1.0) / 6.0
    term2 = excessKurtosis * (2.0 * z3 - 3.0 * z) / 24.0
    term3 = (skewness * skewness) * (z - 2.0 * z3) / 36.0
    return float(term1 - term2 - term3)


def durationGapStressLoss(
    modifiedDuration: float, rateShock: float, marketValue: float
) -> float:
    return float(-(modifiedDuration * rateShock * marketValue))


def liquidityStressLoss(marketValue: float, additionalHaircut: float) -> float:
    return float(marketValue * additionalHaircut)


def cornishFisherDollarVaR(
    portfolioValue: float,
    meanReturn: float,
    stdDev: float,
    zScore: float,
    skewness: float,
    excessKurtosis: float,
) -> float:
    adjustedZ = cornishFisherQuantile(zScore, skewness, excessKurtosis)
    quantile = meanReturn - adjustedZ * stdDev
    lossReturn = max(0.0, -quantile)
    return float(portfolioValue * lossReturn)
