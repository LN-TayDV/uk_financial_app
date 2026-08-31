"""AcademicFinanceFormulas — #406–430 via ``native.academic``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import academic as K
from func.dom.formula.native import bridge as B


class AcademicFinanceFormulas:
    def __init__(self) -> None:
        raise TypeError("AcademicFinanceFormulas is a static utility class")

    @staticmethod
    def logReturn(price1: Decimal, price0: Decimal) -> Decimal:
        return B.dCall(K.logReturn, price1, price0)

    @staticmethod
    def presentValueContinuousCompounding(
        futureValue: Decimal, rate: Decimal, time: Decimal
    ) -> Decimal:
        return B.dCall(K.presentValueContinuousCompounding, futureValue, rate, time)

    @staticmethod
    def fisherExactRealRate(nominalRate: Decimal, inflationRate: Decimal) -> Decimal:
        return B.dCall(K.fisherExactRealRate, nominalRate, inflationRate)

    @staticmethod
    def fisherApproximateNominalRate(
        realRate: Decimal, inflationRate: Decimal
    ) -> Decimal:
        return B.dCall(K.fisherApproximateNominalRate, realRate, inflationRate)

    @staticmethod
    def modiglianiMillerNoTaxValue(unleveredValue: Decimal) -> Decimal:
        return B.dCall(K.modiglianiMillerNoTaxValue, unleveredValue)

    @staticmethod
    def modiglianiMillerCostOfEquityNoTax(
        unleveredCostOfEquity: Decimal,
        costOfDebt: Decimal,
        debtToEquity: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.modiglianiMillerCostOfEquityNoTax,
            unleveredCostOfEquity,
            costOfDebt,
            debtToEquity,
        )

    @staticmethod
    def famaFrenchThreeFactorReturn(
        riskFree: Decimal,
        marketRiskPremium: Decimal,
        smbPremium: Decimal,
        hmlPremium: Decimal,
        betaMarket: Decimal,
        betaSize: Decimal,
        betaValue: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.famaFrenchThreeFactorReturn,
            riskFree,
            marketRiskPremium,
            smbPremium,
            hmlPremium,
            betaMarket,
            betaSize,
            betaValue,
        )

    @staticmethod
    def binomialEuropeanCallCrr(
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        volatility: Decimal,
        timeToMaturity: Decimal,
        steps: int,
    ) -> Decimal:
        try:
            return B.d(
                K.binomialEuropeanCallCrr(
                    float(spot),
                    float(strike),
                    float(riskFreeRate),
                    float(volatility),
                    float(timeToMaturity),
                    steps,
                )
            )
        except ValueError as ex:
            raise FormulaErrors.stepsAtLeast(1) from ex

    @staticmethod
    def waccTargetWeights(
        targetWeightDebt: Decimal,
        costOfDebt: Decimal,
        taxRate: Decimal,
        targetWeightPreferred: Decimal,
        costOfPreferred: Decimal,
        targetWeightEquity: Decimal,
        costOfEquity: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.waccTargetWeights,
            targetWeightDebt,
            costOfDebt,
            taxRate,
            targetWeightPreferred,
            costOfPreferred,
            targetWeightEquity,
            costOfEquity,
        )

    @staticmethod
    def twoAssetPortfolioReturn(
        weight1: Decimal, return1: Decimal, return2: Decimal
    ) -> Decimal:
        return B.dCall(K.twoAssetPortfolioReturn, weight1, return1, return2)

    @staticmethod
    def immunizationAssetWeight(
        liabilityDuration: Decimal, assetDuration: Decimal
    ) -> Decimal:
        return B.dCall(K.immunizationAssetWeight, liabilityDuration, assetDuration)

    @staticmethod
    def bootstrapSpotRatesFromZeros(
        zeroCouponPrices: Sequence[Decimal],
    ) -> list[Decimal]:
        return B.dCallList(K.bootstrapSpotRatesFromZeros, zeroCouponPrices)

    @staticmethod
    def firstBootstrapSpotRate(zeroCouponPrices: Sequence[Decimal]) -> Decimal:
        return B.dCall(K.firstBootstrapSpotRate, zeroCouponPrices)

    @staticmethod
    def internalRateOfReturnNewton(cashFlows: Sequence[Decimal]) -> Decimal:
        try:
            return B.dCall(K.internalRateOfReturnNewton, cashFlows)
        except ValueError as ex:
            raise FormulaErrors.irrRequiresTwoCashFlows() from ex

    @staticmethod
    def annualizedSharpeRatio(periodicSharpe: Decimal, periodsPerYear: int) -> Decimal:
        return B.dCall(K.annualizedSharpeRatio, periodicSharpe, periodsPerYear)

    @staticmethod
    def covarianceFromCorrelation(
        correlation: Decimal, stdDev1: Decimal, stdDev2: Decimal
    ) -> Decimal:
        return B.dCall(K.covarianceFromCorrelation, correlation, stdDev1, stdDev2)

    @staticmethod
    def minimumVariancePortfolioReturn(
        weight1: Decimal, return1: Decimal, return2: Decimal
    ) -> Decimal:
        return B.dCall(K.minimumVariancePortfolioReturn, weight1, return1, return2)

    @staticmethod
    def damodaranCostOfEquityCapm(
        riskFree: Decimal, beta: Decimal, equityRiskPremium: Decimal
    ) -> Decimal:
        return B.dCall(K.damodaranCostOfEquityCapm, riskFree, beta, equityRiskPremium)

    @staticmethod
    def interestRateParityForwardContinuous(
        spot: Decimal,
        domesticRate: Decimal,
        foreignRate: Decimal,
        time: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.interestRateParityForwardContinuous, spot, domesticRate, foreignRate, time
        )

    @staticmethod
    def coveredInterestArbitrageProfit(
        forwardRate: Decimal,
        spotRate: Decimal,
        domesticRate: Decimal,
        foreignRate: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.coveredInterestArbitrageProfit,
            forwardRate,
            spotRate,
            domesticRate,
            foreignRate,
        )

    @staticmethod
    def bondPercentPriceChange(
        modifiedDuration: Decimal, convexity: Decimal, yieldChange: Decimal
    ) -> Decimal:
        return B.dCall(K.bondPercentPriceChange, modifiedDuration, convexity, yieldChange)

    @staticmethod
    def tangencyPortfolioSharpe(
        portfolioReturn: Decimal, riskFree: Decimal, portfolioStdDev: Decimal
    ) -> Decimal:
        return B.dCall(K.tangencyPortfolioSharpe, portfolioReturn, riskFree, portfolioStdDev)

    @staticmethod
    def realOptionDeferValue(
        projectValue: Decimal,
        investmentCost: Decimal,
        riskFreeRate: Decimal,
        timeToDecision: Decimal,
        volatility: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.realOptionDeferValue,
            projectValue,
            investmentCost,
            riskFreeRate,
            timeToDecision,
            volatility,
        )

    @staticmethod
    def damodaranTerminalValueFcff(
        fcffNextPeriod: Decimal, wacc: Decimal, stableGrowth: Decimal
    ) -> Decimal:
        FinanceMath.requireRateGreaterThanGrowth(wacc, stableGrowth, "WACC", "g")
        return B.dCall(K.damodaranTerminalValueFcff, fcffNextPeriod, wacc, stableGrowth)

    @staticmethod
    def accountingBreakevenEbit(
        fixedCosts: Decimal, contributionMarginRatio: Decimal
    ) -> Decimal:
        return B.dCall(K.accountingBreakevenEbit, fixedCosts, contributionMarginRatio)

    @staticmethod
    def financialBreakevenEbit(interestExpense: Decimal) -> Decimal:
        return B.dCall(K.financialBreakevenEbit, interestExpense)

    @staticmethod
    def financialBreakevenEbitWithPreferred(
        interestExpense: Decimal,
        preferredDividends: Decimal,
        taxRate: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.financialBreakevenEbitWithPreferred,
            interestExpense,
            preferredDividends,
            taxRate,
        )
