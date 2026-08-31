"""Portfolio management kernels — numpy (#206–225)."""
from __future__ import annotations

from typing import Sequence

import numpy as np


def portfolioBeta(weights: Sequence[float], assetBetas: Sequence[float]) -> float:
    w = np.asarray(weights, dtype=np.float64)
    b = np.asarray(assetBetas, dtype=np.float64)
    if w.shape != b.shape:
        raise ValueError("array length mismatch")
    return float(w @ b)


def portfolioExpectedReturn(
    weights: Sequence[float], expectedReturns: Sequence[float]
) -> float:
    return portfolioBeta(weights, expectedReturns)  # same Σ w·x


def portfolioStdDev(portfolioVariance: float) -> float:
    return float(np.sqrt(portfolioVariance))


def capitalMarketLineReturn(
    riskFree: float, marketReturn: float, marketStdDev: float, portfolioStdDevValue: float
) -> float:
    slope = (marketReturn - riskFree) / marketStdDev
    return float(riskFree + slope * portfolioStdDevValue)


def securityMarketLineReturn(riskFree: float, beta: float, marketReturn: float) -> float:
    return float(riskFree + beta * (marketReturn - riskFree))


def tangencyWeightAsset1(
    expectedReturn1: float,
    expectedReturn2: float,
    riskFree: float,
    variance1: float,
    variance2: float,
    covariance12: float,
) -> float:
    e1 = expectedReturn1 - riskFree
    e2 = expectedReturn2 - riskFree
    num = e1 * variance2 - e2 * covariance12
    den = e1 * variance2 + e2 * variance1 - e1 * covariance12 - e2 * covariance12
    return float(num / den)


def herfindahlIndex(weights: Sequence[float]) -> float:
    w = np.asarray(weights, dtype=np.float64)
    return float(np.sum(w * w))


def effectiveNumberOfBets(hhi: float) -> float:
    return float(1.0 / hhi)


def diversificationRatio(
    weights: Sequence[float], assetStdDevs: Sequence[float], portfolioStdDevValue: float
) -> float:
    w = np.asarray(weights, dtype=np.float64)
    s = np.asarray(assetStdDevs, dtype=np.float64)
    if w.shape != s.shape:
        raise ValueError("array length mismatch")
    return float((w @ s) / portfolioStdDevValue)


def rebalanceTradeAmount(
    targetWeight: float, currentWeight: float, portfolioValue: float
) -> float:
    return float(abs(targetWeight - currentWeight) * portfolioValue)


def riskContribution(
    weight: float, covarianceWithPortfolio: float, portfolioStdDevValue: float
) -> float:
    return float(weight * covarianceWithPortfolio / portfolioStdDevValue)


def optimalPortfolioSharpe(
    portfolioReturn: float, riskFree: float, portfolioStdDevValue: float
) -> float:
    return float((portfolioReturn - riskFree) / portfolioStdDevValue)


def equityWeightForTargetBeta(
    targetBeta: float, equityBeta: float, bondBeta: float
) -> float:
    return float((targetBeta - bondBeta) / (equityBeta - bondBeta))


def surplusOverLiabilities(assets: float, pvLiabilities: float) -> float:
    return float(assets - pvLiabilities)


def durationGap(assetDuration: float, liabilityDuration: float, assetWeight: float) -> float:
    return float(assetDuration - liabilityDuration * assetWeight)


def portfolioValueAtRisk(
    portfolioValue: float,
    portfolioReturn: float,
    portfolioStdDevValue: float,
    zScore: float,
) -> float:
    quantile = portfolioReturn - zScore * portfolioStdDevValue
    loss = portfolioValue * (-quantile)
    return float(max(0.0, loss))


def maximumDrawdown(peakValue: float, troughValue: float) -> float:
    return float((peakValue - troughValue) / peakValue)


def downsideDeviation(returns: Sequence[float], mar: float) -> float:
    r = np.asarray(returns, dtype=np.float64)
    if r.size == 0:
        return 0.0
    diff = r - mar
    downside = np.minimum(diff, 0.0)
    return float(np.sqrt(np.sum(downside * downside) / r.size))


def sortinoRatioComputed(
    portfolioReturn: float, mar: float, historicalReturns: Sequence[float]
) -> float:
    dd = downsideDeviation(historicalReturns, mar)
    return float((portfolioReturn - mar) / dd)


def impliedEquilibriumReturn(
    riskAversion: float, covarianceWithMarket: float, marketVariance: float
) -> float:
    return float(riskAversion * covarianceWithMarket / marketVariance)
