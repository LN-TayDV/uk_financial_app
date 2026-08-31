"""Risk & return kernels — numpy / scipy (#71–82, #306–338)."""
from __future__ import annotations

from typing import Sequence

import numpy as np

from func.dom.formula.native.capital import capmExpectedReturn
from func.dom.formula.native.cashflow import irr
from func.dom.formula.native.distributions import normPdf
from func.dom.formula.native.stats_tools import linregress


def holdingPeriodReturn(price1: float, price0: float, dividend: float) -> float:
    return float((price1 - price0 + dividend) / price0)


def expectedReturn(probabilities: Sequence[float], returns: Sequence[float]) -> float:
    p = np.asarray(probabilities, dtype=np.float64)
    r = np.asarray(returns, dtype=np.float64)
    if p.shape != r.shape:
        raise ValueError("array length mismatch")
    return float(p @ r)


def variance(probabilities: Sequence[float], returns: Sequence[float]) -> float:
    mean = expectedReturn(probabilities, returns)
    p = np.asarray(probabilities, dtype=np.float64)
    r = np.asarray(returns, dtype=np.float64)
    diff = r - mean
    return float(p @ (diff * diff))


def standardDeviation(varianceValue: float) -> float:
    return float(np.sqrt(varianceValue))


def coefficientOfVariation(stdDev: float, expectedReturnValue: float) -> float:
    return float(stdDev / expectedReturnValue)


def covariance(
    probabilities: Sequence[float],
    returnsAsset: Sequence[float],
    returnsMarket: Sequence[float],
) -> float:
    p = np.asarray(probabilities, dtype=np.float64)
    a = np.asarray(returnsAsset, dtype=np.float64)
    m = np.asarray(returnsMarket, dtype=np.float64)
    if p.shape != a.shape or p.shape != m.shape:
        raise ValueError("array length mismatch")
    meanA = float(p @ a)
    meanM = float(p @ m)
    return float(p @ ((a - meanA) * (m - meanM)))


def correlation(covarianceValue: float, stdDevAsset: float, stdDevMarket: float) -> float:
    return float(covarianceValue / (stdDevAsset * stdDevMarket))


def portfolioReturn(weights: Sequence[float], returns: Sequence[float]) -> float:
    return expectedReturn(weights, returns)


def portfolioVariance(
    weights: Sequence[float], covMatrix: Sequence[Sequence[float]]
) -> float:
    w = np.asarray(weights, dtype=np.float64)
    cov = np.asarray(covMatrix, dtype=np.float64)
    return float(w @ cov @ w)


def beta(covarianceWithMarket: float, marketVariance: float) -> float:
    return float(covarianceWithMarket / marketVariance)


def sharpeRatio(
    portfolioReturnValue: float, riskFree: float, portfolioStdDev: float
) -> float:
    return float((portfolioReturnValue - riskFree) / portfolioStdDev)


def arithmeticMeanReturn(returns: Sequence[float]) -> float:
    arr = np.asarray(list(returns), dtype=np.float64)
    if arr.size == 0:
        raise ValueError("values must not be empty")
    return float(np.mean(arr))


def geometricMeanReturn(growthFactors: Sequence[float]) -> float:
    arr = np.asarray(list(growthFactors), dtype=np.float64)
    if arr.size == 0:
        raise ValueError("values must not be empty")
    if np.any(arr <= 0):
        raise ValueError("geometric mean requires positive")
    return float(np.exp(np.mean(np.log(arr))))


def harmonicMean(values: Sequence[float]) -> float:
    arr = np.asarray(list(values), dtype=np.float64)
    if arr.size == 0:
        raise ValueError("values must not be empty")
    if np.any(arr == 0):
        raise ValueError("harmonic mean requires nonzero")
    return float(arr.size / np.sum(1.0 / arr))


def timeWeightedReturn(onePlusHprFactors: Sequence[float]) -> float:
    arr = np.asarray(list(onePlusHprFactors), dtype=np.float64)
    return float(np.prod(arr) - 1.0)


def moneyWeightedReturn(cashFlows: Sequence[float]) -> float:
    return irr(cashFlows)


def roySafetyFirstRatio(
    expectedReturnValue: float, thresholdReturn: float, portfolioStdDev: float
) -> float:
    return float((expectedReturnValue - thresholdReturn) / portfolioStdDev)


def chebyshevMinimumPercentWithin(k: float) -> float:
    return float(1.0 - 1.0 / (k * k))


def sampleVariance(values: Sequence[float]) -> float:
    arr = np.asarray(list(values), dtype=np.float64)
    if arr.size < 2:
        raise ValueError("sample variance requires two values")
    return float(np.var(arr, ddof=1))


def sampleStandardDeviation(values: Sequence[float]) -> float:
    return float(np.sqrt(sampleVariance(values)))


def dollarVar(
    portfolioValue: float, meanReturn: float, stdDev: float, zScore: float
) -> float:
    """Parametric dollar VaR (loss return × portfolio value)."""
    quantile = meanReturn - zScore * stdDev
    lossReturn = max(0.0, -quantile)
    return float(portfolioValue * lossReturn)


def standardErrorOfMean(values: Sequence[float]) -> float:
    arr = list(values)
    return float(sampleStandardDeviation(arr) / np.sqrt(len(arr)))


def regressionSlope(x: Sequence[float], y: Sequence[float]) -> float:
    return float(linregress(list(x), list(y)).slope)


def regressionIntercept(x: Sequence[float], y: Sequence[float]) -> float:
    return float(linregress(list(x), list(y)).intercept)


def rSquared(x: Sequence[float], y: Sequence[float]) -> float:
    r = linregress(list(x), list(y)).rvalue
    return float(r * r)


def trackingError(activeReturns: Sequence[float]) -> float:
    return sampleStandardDeviation(activeReturns)


def twoAssetPortfolioVariance(
    weight1: float,
    weight2: float,
    variance1: float,
    variance2: float,
    covariance12: float,
) -> float:
    return float(
        weight1 * weight1 * variance1
        + weight2 * weight2 * variance2
        + 2.0 * weight1 * weight2 * covariance12
    )


def twoAssetPortfolioStdDev(
    weight1: float,
    weight2: float,
    stdDev1: float,
    stdDev2: float,
    correlationValue: float,
) -> float:
    cov = stdDev1 * stdDev2 * correlationValue
    return float(
        np.sqrt(
            twoAssetPortfolioVariance(
                weight1, weight2, stdDev1 * stdDev1, stdDev2 * stdDev2, cov
            )
        )
    )


def globalMinimumVarianceWeightAsset1(
    variance1: float, variance2: float, covariance12: float
) -> float:
    return float((variance2 - covariance12) / (variance1 + variance2 - 2.0 * covariance12))


def treynorRatio(
    portfolioReturnValue: float, riskFree: float, portfolioBeta: float
) -> float:
    return float((portfolioReturnValue - riskFree) / portfolioBeta)


def sortinoRatio(
    portfolioReturnValue: float,
    minimumAcceptableReturn: float,
    downsideDeviation: float,
) -> float:
    return float((portfolioReturnValue - minimumAcceptableReturn) / downsideDeviation)


def informationRatio(
    portfolioReturnValue: float, benchmarkReturn: float, trackingErrorValue: float
) -> float:
    return float((portfolioReturnValue - benchmarkReturn) / trackingErrorValue)


def mSquared(
    portfolioReturnValue: float,
    riskFree: float,
    portfolioStdDev: float,
    marketStdDev: float,
) -> float:
    return float(
        riskFree
        + sharpeRatio(portfolioReturnValue, riskFree, portfolioStdDev) * marketStdDev
    )


def activeReturn(portfolioReturnValue: float, benchmarkReturn: float) -> float:
    return float(portfolioReturnValue - benchmarkReturn)


def valueAtRiskParametric(meanReturn: float, stdDev: float, zScore: float) -> float:
    return float(meanReturn - zScore * stdDev)


def expectedShortfallNormal(
    meanReturn: float, stdDev: float, zScore: float, tailProbability: float
) -> float:
    factor = float(normPdf(zScore)) / (1.0 - tailProbability)
    return float(meanReturn - stdDev * factor)


def appraisalRatio(alpha: float, trackingErrorValue: float) -> float:
    return float(alpha / trackingErrorValue)


def implementationShortfall(
    paperPortfolioReturn: float, actualPortfolioReturn: float
) -> float:
    return float(paperPortfolioReturn - actualPortfolioReturn)


def effectiveSpread(tradePrice: float, midQuote: float) -> float:
    return float(2.0 * abs(tradePrice - midQuote))


def upMarketCaptureRatio(portfolioUpReturn: float, benchmarkUpReturn: float) -> float:
    return float(portfolioUpReturn / benchmarkUpReturn)


def downMarketCaptureRatio(
    portfolioDownReturn: float, benchmarkDownReturn: float
) -> float:
    return float(portfolioDownReturn / benchmarkDownReturn)


def capitalAllocationLineReturn(
    riskFree: float,
    portfolioReturnValue: float,
    portfolioStdDev: float,
    clientPortfolioStdDev: float,
) -> float:
    slope = (portfolioReturnValue - riskFree) / portfolioStdDev
    return float(riskFree + slope * clientPortfolioStdDev)


def liquidityAdjustedValue(marketValue: float, haircut: float) -> float:
    return float(marketValue * (1.0 - haircut))


def leveredPortfolioReturn(
    portfolioReturnValue: float, riskFree: float, leverage: float
) -> float:
    return float(
        portfolioReturnValue + (portfolioReturnValue - riskFree) * (leverage - 1.0)
    )


def weightDrift(currentWeight: float, targetWeight: float) -> float:
    return float(abs(currentWeight - targetWeight))
