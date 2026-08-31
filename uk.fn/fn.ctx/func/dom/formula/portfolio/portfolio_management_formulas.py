"""PortfolioManagementFormulas — #206–225 via ``native.portfolio``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import bridge as B
from func.dom.formula.native import portfolio as K


class PortfolioManagementFormulas:
    def __init__(self) -> None:
        raise TypeError("PortfolioManagementFormulas is a static utility class")

    @staticmethod
    def portfolioBeta(weights: Sequence[Decimal], assetBetas: Sequence[Decimal]) -> Decimal:
        try:
            return B.d(K.portfolioBeta(B.fSeq(weights), B.fSeq(assetBetas)))
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def portfolioExpectedReturn(
        weights: Sequence[Decimal], expectedReturns: Sequence[Decimal]
    ) -> Decimal:
        try:
            return B.d(K.portfolioExpectedReturn(B.fSeq(weights), B.fSeq(expectedReturns)))
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def portfolioStdDev(portfolioVariance: Decimal) -> Decimal:
        return B.dCall(K.portfolioStdDev, portfolioVariance)

    @staticmethod
    def capitalMarketLineReturn(
        riskFree: Decimal,
        marketReturn: Decimal,
        marketStdDev: Decimal,
        portfolioStdDev: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.capitalMarketLineReturn, riskFree, marketReturn, marketStdDev, portfolioStdDev
        )

    @staticmethod
    def securityMarketLineReturn(
        riskFree: Decimal, beta: Decimal, marketReturn: Decimal
    ) -> Decimal:
        return B.dCall(K.securityMarketLineReturn, riskFree, beta, marketReturn)

    @staticmethod
    def tangencyWeightAsset1(
        expectedReturn1: Decimal,
        expectedReturn2: Decimal,
        riskFree: Decimal,
        variance1: Decimal,
        variance2: Decimal,
        covariance12: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.tangencyWeightAsset1,
            expectedReturn1,
            expectedReturn2,
            riskFree,
            variance1,
            variance2,
            covariance12,
        )

    @staticmethod
    def herfindahlIndex(weights: Sequence[Decimal]) -> Decimal:
        return B.d(K.herfindahlIndex(B.fSeq(weights)))

    @staticmethod
    def effectiveNumberOfBets(herfindahlIndex: Decimal) -> Decimal:
        return B.dCall(K.effectiveNumberOfBets, herfindahlIndex)

    @staticmethod
    def diversificationRatio(
        weights: Sequence[Decimal],
        assetStdDevs: Sequence[Decimal],
        portfolioStdDev: Decimal,
    ) -> Decimal:
        try:
            return B.d(
                K.diversificationRatio(B.fSeq(weights), B.fSeq(assetStdDevs), float(portfolioStdDev))
            )
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def rebalanceTradeAmount(
        targetWeight: Decimal, currentWeight: Decimal, portfolioValue: Decimal
    ) -> Decimal:
        return B.dCall(K.rebalanceTradeAmount, targetWeight, currentWeight, portfolioValue)

    @staticmethod
    def riskContribution(
        weight: Decimal, covarianceWithPortfolio: Decimal, portfolioStdDev: Decimal
    ) -> Decimal:
        return B.dCall(K.riskContribution, weight, covarianceWithPortfolio, portfolioStdDev)

    @staticmethod
    def optimalPortfolioSharpe(
        portfolioReturn: Decimal, riskFree: Decimal, portfolioStdDev: Decimal
    ) -> Decimal:
        return B.dCall(K.optimalPortfolioSharpe, portfolioReturn, riskFree, portfolioStdDev)

    @staticmethod
    def equityWeightForTargetBeta(
        targetBeta: Decimal, equityBeta: Decimal, bondBeta: Decimal
    ) -> Decimal:
        return B.dCall(K.equityWeightForTargetBeta, targetBeta, equityBeta, bondBeta)

    @staticmethod
    def surplusOverLiabilities(assets: Decimal, pvLiabilities: Decimal) -> Decimal:
        return B.dCall(K.surplusOverLiabilities, assets, pvLiabilities)

    @staticmethod
    def durationGap(
        assetDuration: Decimal, liabilityDuration: Decimal, assetWeight: Decimal
    ) -> Decimal:
        return B.dCall(K.durationGap, assetDuration, liabilityDuration, assetWeight)

    @staticmethod
    def portfolioValueAtRisk(
        portfolioValue: Decimal,
        portfolioReturn: Decimal,
        portfolioStdDev: Decimal,
        zScore: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.portfolioValueAtRisk, portfolioValue, portfolioReturn, portfolioStdDev, zScore
        )

    @staticmethod
    def maximumDrawdown(peakValue: Decimal, troughValue: Decimal) -> Decimal:
        return B.dCall(K.maximumDrawdown, peakValue, troughValue)

    @staticmethod
    def downsideDeviation(
        returns: Sequence[Decimal], minimumAcceptableReturn: Decimal
    ) -> Decimal:
        return B.d(K.downsideDeviation(B.fSeq(returns), float(minimumAcceptableReturn)))

    @staticmethod
    def sortinoRatioComputed(
        portfolioReturn: Decimal,
        mar: Decimal,
        historicalReturns: Sequence[Decimal],
    ) -> Decimal:
        return B.d(
            K.sortinoRatioComputed(float(portfolioReturn), float(mar), B.fSeq(historicalReturns))
        )

    @staticmethod
    def impliedEquilibriumReturn(
        riskAversion: Decimal,
        covarianceWithMarket: Decimal,
        marketVariance: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.impliedEquilibriumReturn, riskAversion, covarianceWithMarket, marketVariance
        )
