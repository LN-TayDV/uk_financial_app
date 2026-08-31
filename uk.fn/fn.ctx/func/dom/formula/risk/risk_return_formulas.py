"""RiskReturnFormulas — #71–82, #306–338 via ``native.risk_return``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import bridge as B
from func.dom.formula.native import capital as Cap
from func.dom.formula.native import risk_return as K


def _lenErr(ex: Exception) -> ValueError:
    msg = str(ex).lower()
    if "regression" in msg or "at least" in msg:
        return FormulaErrors.arraysSameLengthAtLeast(2)
    if "empty" in msg:
        return FormulaErrors.valuesMustNotBeEmpty()
    if "geometric" in msg:
        return FormulaErrors.geometricMeanRequiresPositive()
    if "sample variance" in msg:
        return FormulaErrors.sampleVarianceRequiresTwoValues()
    return FormulaErrors.arrayLengthMismatch()


class RiskReturnFormulas:
    def __init__(self) -> None:
        raise TypeError("RiskReturnFormulas is a static utility class")

    @staticmethod
    def holdingPeriodReturn(price1: Decimal, price0: Decimal, dividend: Decimal) -> Decimal:
        return B.dCall(K.holdingPeriodReturn, price1, price0, dividend)

    @staticmethod
    def expectedReturn(
        probabilities: Sequence[Decimal], returns: Sequence[Decimal]
    ) -> Decimal:
        try:
            return B.d(K.expectedReturn(B.fSeq(probabilities), B.fSeq(returns)))
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def variance(probabilities: Sequence[Decimal], returns: Sequence[Decimal]) -> Decimal:
        try:
            return B.d(K.variance(B.fSeq(probabilities), B.fSeq(returns)))
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def standardDeviation(variance: Decimal) -> Decimal:
        return B.dCall(K.standardDeviation, variance)

    @staticmethod
    def coefficientOfVariation(stdDev: Decimal, expectedReturn: Decimal) -> Decimal:
        return B.dCall(K.coefficientOfVariation, stdDev, expectedReturn)

    @staticmethod
    def covariance(
        probabilities: Sequence[Decimal],
        returnsAsset: Sequence[Decimal],
        returnsMarket: Sequence[Decimal],
    ) -> Decimal:
        try:
            return B.d(
                K.covariance(
                    B.fSeq(probabilities), B.fSeq(returnsAsset), B.fSeq(returnsMarket)
                )
            )
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def correlation(
        covariance: Decimal, stdDevAsset: Decimal, stdDevMarket: Decimal
    ) -> Decimal:
        return B.dCall(K.correlation, covariance, stdDevAsset, stdDevMarket)

    @staticmethod
    def portfolioReturn(weights: Sequence[Decimal], returns: Sequence[Decimal]) -> Decimal:
        try:
            return B.d(K.portfolioReturn(B.fSeq(weights), B.fSeq(returns)))
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def portfolioVariance(
        weights: Sequence[Decimal], covMatrix: Sequence[Sequence[Decimal]]
    ) -> Decimal:
        mat = [[float(c) for c in row] for row in covMatrix]
        return B.d(K.portfolioVariance(B.fSeq(weights), mat))

    @staticmethod
    def beta(covarianceWithMarket: Decimal, marketVariance: Decimal) -> Decimal:
        return B.dCall(K.beta, covarianceWithMarket, marketVariance)

    @staticmethod
    def capmExpectedReturn(
        riskFree: Decimal, beta: Decimal, marketReturn: Decimal
    ) -> Decimal:
        return B.dCall(Cap.capmExpectedReturn, riskFree, beta, marketReturn)

    @staticmethod
    def sharpeRatio(
        portfolioReturn: Decimal, riskFree: Decimal, portfolioStdDev: Decimal
    ) -> Decimal:
        return B.dCall(K.sharpeRatio, portfolioReturn, riskFree, portfolioStdDev)

    @staticmethod
    def arithmeticMeanReturn(returns: Sequence[Decimal]) -> Decimal:
        try:
            return B.d(K.arithmeticMeanReturn(B.fSeq(returns)))
        except ValueError as ex:
            raise _lenErr(ex) from ex

    @staticmethod
    def geometricMeanReturn(growthFactors: Sequence[Decimal]) -> Decimal:
        try:
            return B.d(K.geometricMeanReturn(B.fSeq(growthFactors)))
        except ValueError as ex:
            raise _lenErr(ex) from ex

    @staticmethod
    def harmonicMean(values: Sequence[Decimal]) -> Decimal:
        try:
            return B.d(K.harmonicMean(B.fSeq(values)))
        except ValueError as ex:
            raise _lenErr(ex) from ex

    @staticmethod
    def timeWeightedReturn(onePlusHprFactors: Sequence[Decimal]) -> Decimal:
        return B.d(K.timeWeightedReturn(B.fSeq(onePlusHprFactors)))

    @staticmethod
    def moneyWeightedReturn(cashFlows: Sequence[Decimal]) -> Decimal:
        return B.d(K.moneyWeightedReturn(B.fSeq(cashFlows)))

    @staticmethod
    def roySafetyFirstRatio(
        expectedReturn: Decimal, thresholdReturn: Decimal, portfolioStdDev: Decimal
    ) -> Decimal:
        return B.dCall(K.roySafetyFirstRatio, expectedReturn, thresholdReturn, portfolioStdDev)

    @staticmethod
    def chebyshevMinimumPercentWithin(k: Decimal) -> Decimal:
        return B.dCall(K.chebyshevMinimumPercentWithin, k)

    @staticmethod
    def sampleVariance(values: Sequence[Decimal]) -> Decimal:
        try:
            return B.d(K.sampleVariance(B.fSeq(values)))
        except ValueError as ex:
            raise FormulaErrors.sampleVarianceRequiresTwoValues() from ex

    @staticmethod
    def sampleStandardDeviation(values: Sequence[Decimal]) -> Decimal:
        try:
            return B.d(K.sampleStandardDeviation(B.fSeq(values)))
        except ValueError as ex:
            raise FormulaErrors.sampleVarianceRequiresTwoValues() from ex

    @staticmethod
    def standardErrorOfMean(values: Sequence[Decimal]) -> Decimal:
        try:
            return B.d(K.standardErrorOfMean(B.fSeq(values)))
        except ValueError as ex:
            raise FormulaErrors.sampleVarianceRequiresTwoValues() from ex

    @staticmethod
    def regressionSlope(x: Sequence[Decimal], y: Sequence[Decimal]) -> Decimal:
        RiskReturnFormulas._requireRegressionArrays(x, y)
        return B.d(K.regressionSlope(B.fSeq(x), B.fSeq(y)))

    @staticmethod
    def regressionIntercept(x: Sequence[Decimal], y: Sequence[Decimal]) -> Decimal:
        RiskReturnFormulas._requireRegressionArrays(x, y)
        return B.d(K.regressionIntercept(B.fSeq(x), B.fSeq(y)))

    @staticmethod
    def rSquared(x: Sequence[Decimal], y: Sequence[Decimal]) -> Decimal:
        RiskReturnFormulas._requireRegressionArrays(x, y)
        return B.d(K.rSquared(B.fSeq(x), B.fSeq(y)))

    @staticmethod
    def trackingError(activeReturns: Sequence[Decimal]) -> Decimal:
        try:
            return B.d(K.trackingError(B.fSeq(activeReturns)))
        except ValueError as ex:
            raise FormulaErrors.sampleVarianceRequiresTwoValues() from ex

    @staticmethod
    def twoAssetPortfolioVariance(
        weight1: Decimal,
        weight2: Decimal,
        variance1: Decimal,
        variance2: Decimal,
        covariance12: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.twoAssetPortfolioVariance, weight1, weight2, variance1, variance2, covariance12
        )

    @staticmethod
    def twoAssetPortfolioStdDev(
        weight1: Decimal,
        weight2: Decimal,
        stdDev1: Decimal,
        stdDev2: Decimal,
        correlation: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.twoAssetPortfolioStdDev, weight1, weight2, stdDev1, stdDev2, correlation
        )

    @staticmethod
    def globalMinimumVarianceWeightAsset1(
        variance1: Decimal, variance2: Decimal, covariance12: Decimal
    ) -> Decimal:
        return B.dCall(K.globalMinimumVarianceWeightAsset1, variance1, variance2, covariance12)

    @staticmethod
    def treynorRatio(
        portfolioReturn: Decimal, riskFree: Decimal, portfolioBeta: Decimal
    ) -> Decimal:
        return B.dCall(K.treynorRatio, portfolioReturn, riskFree, portfolioBeta)

    @staticmethod
    def sortinoRatio(
        portfolioReturn: Decimal,
        minimumAcceptableReturn: Decimal,
        downsideDeviation: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.sortinoRatio, portfolioReturn, minimumAcceptableReturn, downsideDeviation
        )

    @staticmethod
    def informationRatio(
        portfolioReturn: Decimal, benchmarkReturn: Decimal, trackingError: Decimal
    ) -> Decimal:
        return B.dCall(K.informationRatio, portfolioReturn, benchmarkReturn, trackingError)

    @staticmethod
    def mSquared(
        portfolioReturn: Decimal,
        riskFree: Decimal,
        portfolioStdDev: Decimal,
        marketStdDev: Decimal,
    ) -> Decimal:
        return B.dCall(K.mSquared, portfolioReturn, riskFree, portfolioStdDev, marketStdDev)

    @staticmethod
    def activeReturn(portfolioReturn: Decimal, benchmarkReturn: Decimal) -> Decimal:
        return B.dCall(K.activeReturn, portfolioReturn, benchmarkReturn)

    @staticmethod
    def valueAtRiskParametric(
        meanReturn: Decimal, stdDev: Decimal, zScore: Decimal
    ) -> Decimal:
        return B.dCall(K.valueAtRiskParametric, meanReturn, stdDev, zScore)

    @staticmethod
    def expectedShortfallNormal(
        meanReturn: Decimal,
        stdDev: Decimal,
        zScore: Decimal,
        tailProbability: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.expectedShortfallNormal, meanReturn, stdDev, zScore, tailProbability
        )

    @staticmethod
    def appraisalRatio(alpha: Decimal, trackingError: Decimal) -> Decimal:
        return B.dCall(K.appraisalRatio, alpha, trackingError)

    @staticmethod
    def implementationShortfall(
        paperPortfolioReturn: Decimal, actualPortfolioReturn: Decimal
    ) -> Decimal:
        return B.dCall(K.implementationShortfall, paperPortfolioReturn, actualPortfolioReturn)

    @staticmethod
    def effectiveSpread(tradePrice: Decimal, midQuote: Decimal) -> Decimal:
        return B.dCall(K.effectiveSpread, tradePrice, midQuote)

    @staticmethod
    def upMarketCaptureRatio(
        portfolioUpReturn: Decimal, benchmarkUpReturn: Decimal
    ) -> Decimal:
        return B.dCall(K.upMarketCaptureRatio, portfolioUpReturn, benchmarkUpReturn)

    @staticmethod
    def downMarketCaptureRatio(
        portfolioDownReturn: Decimal, benchmarkDownReturn: Decimal
    ) -> Decimal:
        return B.dCall(K.downMarketCaptureRatio, portfolioDownReturn, benchmarkDownReturn)

    @staticmethod
    def capitalAllocationLineReturn(
        riskFree: Decimal,
        portfolioReturn: Decimal,
        portfolioStdDev: Decimal,
        clientPortfolioStdDev: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.capitalAllocationLineReturn,
            riskFree,
            portfolioReturn,
            portfolioStdDev,
            clientPortfolioStdDev,
        )

    @staticmethod
    def liquidityAdjustedValue(marketValue: Decimal, haircut: Decimal) -> Decimal:
        return B.dCall(K.liquidityAdjustedValue, marketValue, haircut)

    @staticmethod
    def leveredPortfolioReturn(
        portfolioReturn: Decimal, riskFree: Decimal, leverage: Decimal
    ) -> Decimal:
        return B.dCall(K.leveredPortfolioReturn, portfolioReturn, riskFree, leverage)

    @staticmethod
    def weightDrift(currentWeight: Decimal, targetWeight: Decimal) -> Decimal:
        return B.dCall(K.weightDrift, currentWeight, targetWeight)

    @staticmethod
    def _requireRegressionArrays(x: Sequence[Decimal], y: Sequence[Decimal]) -> None:
        if len(x) != len(y) or len(x) < 2:
            raise FormulaErrors.arraysSameLengthAtLeast(2)
