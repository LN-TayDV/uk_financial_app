"""Academic finance kernels — numpy (#406–430)."""
from __future__ import annotations

from typing import Sequence

import numpy as np

from func.dom.formula.native.capital import capmExpectedReturn, wacc
from func.dom.formula.native.cashflow import irr
from func.dom.formula.native.options import blackScholesCall
from func.dom.formula.native.portfolio import (
    optimalPortfolioSharpe,
    portfolioExpectedReturn,
)


def logReturn(price1: float, price0: float) -> float:
    return float(np.log(price1 / price0))


def presentValueContinuousCompounding(
    futureValue: float, rate: float, time: float
) -> float:
    return float(futureValue * np.exp(-rate * time))


def fisherExactRealRate(nominalRate: float, inflationRate: float) -> float:
    return float((1.0 + nominalRate) / (1.0 + inflationRate) - 1.0)


def fisherApproximateNominalRate(realRate: float, inflationRate: float) -> float:
    return float(realRate + inflationRate)


def modiglianiMillerNoTaxValue(unleveredValue: float) -> float:
    return float(unleveredValue)


def modiglianiMillerCostOfEquityNoTax(
    unleveredCostOfEquity: float, costOfDebt: float, debtToEquity: float
) -> float:
    return float(
        unleveredCostOfEquity + (unleveredCostOfEquity - costOfDebt) * debtToEquity
    )


def famaFrenchThreeFactorReturn(
    riskFree: float,
    marketRiskPremium: float,
    smbPremium: float,
    hmlPremium: float,
    betaMarket: float,
    betaSize: float,
    betaValue: float,
) -> float:
    return float(
        riskFree
        + betaMarket * marketRiskPremium
        + betaSize * smbPremium
        + betaValue * hmlPremium
    )


def binomialEuropeanCallCrr(
    spot: float,
    strike: float,
    riskFreeRate: float,
    volatility: float,
    timeToMaturity: float,
    steps: int,
) -> float:
    if steps < 1:
        raise ValueError("steps at least 1")
    dt = timeToMaturity / steps
    u = float(np.exp(volatility * np.sqrt(dt)))
    d = 1.0 / u
    upProb = (np.exp(riskFreeRate * dt) - d) / (u - d)
    j = np.arange(steps + 1, dtype=np.float64)
    terminalSpot = spot * np.power(u, j) * np.power(d, steps - j)
    values = np.maximum(terminalSpot - strike, 0.0)
    disc = float(np.exp(-riskFreeRate * dt))
    for _ in range(steps):
        values = disc * (upProb * values[1:] + (1.0 - upProb) * values[:-1])
    return float(values[0])


def waccTargetWeights(
    targetWeightDebt: float,
    costOfDebt: float,
    taxRate: float,
    targetWeightPreferred: float,
    costOfPreferred: float,
    targetWeightEquity: float,
    costOfEquity: float,
) -> float:
    return wacc(
        targetWeightDebt,
        costOfDebt,
        taxRate,
        targetWeightPreferred,
        costOfPreferred,
        targetWeightEquity,
        costOfEquity,
    )


def twoAssetPortfolioReturn(weight1: float, return1: float, return2: float) -> float:
    return portfolioExpectedReturn([weight1, 1.0 - weight1], [return1, return2])


def immunizationAssetWeight(liabilityDuration: float, assetDuration: float) -> float:
    return float(liabilityDuration / assetDuration)


def bootstrapSpotRatesFromZeros(zeroCouponPrices: Sequence[float]) -> list[float]:
    spots: list[float] = []
    for t, price in enumerate(zeroCouponPrices):
        periods = t + 1
        spots.append(float((1.0 / price) ** (1.0 / periods) - 1.0))
    return spots


def firstBootstrapSpotRate(zeroCouponPrices: Sequence[float]) -> float:
    """#417 first spot from bootstrap zeros."""
    spots = bootstrapSpotRatesFromZeros(zeroCouponPrices)
    if not spots:
        raise ValueError("zero coupon prices required")
    return spots[0]


def internalRateOfReturnNewton(cashFlows: Sequence[float]) -> float:
    return irr(cashFlows, guess=0.1)


def annualizedSharpeRatio(periodicSharpe: float, periodsPerYear: int) -> float:
    return float(periodicSharpe * np.sqrt(periodsPerYear))


def covarianceFromCorrelation(
    correlation: float, stdDev1: float, stdDev2: float
) -> float:
    return float(correlation * stdDev1 * stdDev2)


def minimumVariancePortfolioReturn(
    weight1: float, return1: float, return2: float
) -> float:
    return twoAssetPortfolioReturn(weight1, return1, return2)


def damodaranCostOfEquityCapm(
    riskFree: float, beta: float, equityRiskPremium: float
) -> float:
    marketReturn = riskFree + equityRiskPremium
    return capmExpectedReturn(riskFree, beta, marketReturn)


def interestRateParityForwardContinuous(
    spot: float, domesticRate: float, foreignRate: float, time: float
) -> float:
    return float(spot * np.exp((domesticRate - foreignRate) * time))


def coveredInterestArbitrageProfit(
    forwardRate: float, spotRate: float, domesticRate: float, foreignRate: float
) -> float:
    rateDiff = domesticRate - foreignRate
    syntheticForward = spotRate * (1.0 + rateDiff)
    return float(forwardRate - syntheticForward)


def bondPercentPriceChange(
    modifiedDuration: float, convexity: float, yieldChange: float
) -> float:
    return float(
        -modifiedDuration * yieldChange + 0.5 * convexity * yieldChange * yieldChange
    )


def tangencyPortfolioSharpe(
    portfolioReturn: float, riskFree: float, portfolioStdDev: float
) -> float:
    return optimalPortfolioSharpe(portfolioReturn, riskFree, portfolioStdDev)


def realOptionDeferValue(
    projectValue: float,
    investmentCost: float,
    riskFreeRate: float,
    timeToDecision: float,
    volatility: float,
) -> float:
    return blackScholesCall(
        projectValue, investmentCost, riskFreeRate, timeToDecision, volatility, 0.0
    )


def damodaranTerminalValueFcff(
    fcffNextPeriod: float, wacc: float, stableGrowth: float
) -> float:
    if wacc <= stableGrowth:
        raise ValueError("rate must exceed growth")
    return float(fcffNextPeriod * (1.0 + stableGrowth) / (wacc - stableGrowth))


def accountingBreakevenEbit(fixedCosts: float, contributionMarginRatio: float) -> float:
    return float(fixedCosts / contributionMarginRatio)


def financialBreakevenEbit(interestExpense: float) -> float:
    return float(interestExpense)


def financialBreakevenEbitWithPreferred(
    interestExpense: float, preferredDividends: float, taxRate: float
) -> float:
    return float(interestExpense + preferredDividends / (1.0 - taxRate))
