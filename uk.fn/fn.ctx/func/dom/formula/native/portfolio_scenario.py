"""Portfolio scenario evaluate — float end-to-end (#496–505 helpers)."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Optional, Sequence

from func.dom.formula.native import frontier as Fron
from func.dom.formula.native import portfolio as Port
from func.dom.formula.native import scenario as Sc


@dataclass(frozen=True, slots=True)
class RebalanceTradeFloat:
    assetIndex: int
    currentWeight: float
    targetWeight: float
    weightChange: float
    tradeAmount: float


@dataclass(frozen=True, slots=True)
class PortfolioScenarioFloat:
    weights: tuple[float, ...]
    expectedReturn: float
    stdDev: float
    sharpeRatio: float
    portfolioBeta: Optional[float]
    dollarVar: float
    herfindahlIndex: float
    effectiveBets: float
    diversificationRatio: Optional[float]
    rebalanceTrades: tuple[RebalanceTradeFloat, ...]


def rebalancePlan(
    currentWeights: Sequence[float],
    targetWeights: Sequence[float],
    portfolioValue: float,
) -> list[RebalanceTradeFloat]:
    if len(currentWeights) != len(targetWeights):
        raise ValueError("array length mismatch")
    trades: list[RebalanceTradeFloat] = []
    for i, (cur, tgt) in enumerate(zip(currentWeights, targetWeights)):
        change = tgt - cur
        amount = Port.rebalanceTradeAmount(tgt, cur, portfolioValue)
        trades.append(RebalanceTradeFloat(i, cur, tgt, change, amount))
    return trades


def evaluateAtWeights(
    currentWeights: Sequence[float],
    expectedReturns: Sequence[float],
    covarianceMatrix: Sequence[Sequence[float]],
    assetStdDevs: Optional[Sequence[float]],
    assetBetas: Optional[Sequence[float]],
    riskFreeRate: float,
    portfolioValue: float,
    zScoreForVar: float,
    weights: Sequence[float],
) -> PortfolioScenarioFloat:
    if len(weights) != len(currentWeights):
        raise ValueError("weights length mismatch")
    er = Port.portfolioExpectedReturn(weights, expectedReturns)
    std = Fron.portfolioStdDev(weights, covarianceMatrix)
    sharpe = Port.optimalPortfolioSharpe(er, riskFreeRate, std)
    beta = Port.portfolioBeta(weights, assetBetas) if assetBetas is not None else None
    dollarVar = Port.portfolioValueAtRisk(portfolioValue, er, std, zScoreForVar)
    hhi = Port.herfindahlIndex(weights)
    effective = Port.effectiveNumberOfBets(hhi)
    divers = (
        Port.diversificationRatio(weights, assetStdDevs, std)
        if assetStdDevs is not None
        else None
    )
    trades = rebalancePlan(currentWeights, weights, portfolioValue)
    return PortfolioScenarioFloat(
        tuple(float(w) for w in weights),
        er,
        std,
        sharpe,
        beta,
        dollarVar,
        hhi,
        effective,
        divers,
        tuple(trades),
    )


def returnStressScenarios(
    currentWeights: Sequence[float],
    expectedReturns: Sequence[float],
    covarianceMatrix: Sequence[Sequence[float]],
    assetStdDevs: Optional[Sequence[float]],
    assetBetas: Optional[Sequence[float]],
    riskFreeRate: float,
    portfolioValue: float,
    zScoreForVar: float,
    returnShocks: Sequence[float],
) -> list[PortfolioScenarioFloat]:
    baseStd = Fron.portfolioStdDev(currentWeights, covarianceMatrix)
    baseReturn = Port.portfolioExpectedReturn(currentWeights, expectedReturns)
    beta = (
        Port.portfolioBeta(currentWeights, assetBetas) if assetBetas is not None else None
    )
    hhi = Port.herfindahlIndex(currentWeights)
    divers = (
        Port.diversificationRatio(currentWeights, assetStdDevs, baseStd)
        if assetStdDevs is not None
        else None
    )
    results: list[PortfolioScenarioFloat] = []
    for shock in returnShocks:
        stressedReturn = baseReturn + shock
        stressedValue = portfolioValue * (1.0 + shock)
        dollarVar = Port.portfolioValueAtRisk(
            stressedValue, stressedReturn, baseStd, zScoreForVar
        )
        results.append(
            PortfolioScenarioFloat(
                tuple(float(w) for w in currentWeights),
                stressedReturn,
                baseStd,
                Port.optimalPortfolioSharpe(stressedReturn, riskFreeRate, baseStd),
                beta,
                dollarVar,
                hhi,
                Port.effectiveNumberOfBets(hhi),
                divers,
                tuple(),
            )
        )
    return results


def volatilityStressWeights(
    currentWeights: Sequence[float],
    expectedReturns: Sequence[float],
    covarianceMatrix: Sequence[Sequence[float]],
    assetStdDevs: Optional[Sequence[float]],
    assetBetas: Optional[Sequence[float]],
    riskFreeRate: float,
    portfolioValue: float,
    zScoreForVar: float,
    volatilityMultiplier: float,
) -> PortfolioScenarioFloat:
    stressedCov = Sc.scaleCovariance(covarianceMatrix, volatilityMultiplier)
    stressedStd = (
        Sc.scaleArray(assetStdDevs, volatilityMultiplier)
        if assetStdDevs is not None
        else None
    )
    return evaluateAtWeights(
        currentWeights,
        expectedReturns,
        stressedCov,
        stressedStd,
        assetBetas,
        riskFreeRate,
        portfolioValue,
        zScoreForVar,
        currentWeights,
    )
