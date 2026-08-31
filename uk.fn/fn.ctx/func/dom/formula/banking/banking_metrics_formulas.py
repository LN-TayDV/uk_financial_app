"""BankingMetricsFormulas — #276–285 via ``native.banking``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import banking as K
from func.dom.formula.native import bridge as B


class BankingMetricsFormulas:
    def __init__(self) -> None:
        raise TypeError("BankingMetricsFormulas is a static utility class")

    @staticmethod
    def netInterestMargin(
        interestIncome: Decimal,
        interestExpense: Decimal,
        averageEarningAssets: Decimal,
    ) -> Decimal:
        return B.dCall(K.netInterestMargin, interestIncome, interestExpense, averageEarningAssets)

    @staticmethod
    def netInterestIncome(interestIncome: Decimal, interestExpense: Decimal) -> Decimal:
        return B.dCall(K.netInterestIncome, interestIncome, interestExpense)

    @staticmethod
    def costToIncomeRatio(operatingCosts: Decimal, operatingIncome: Decimal) -> Decimal:
        return B.dCall(K.costToIncomeRatio, operatingCosts, operatingIncome)

    @staticmethod
    def loanToDepositRatio(totalLoans: Decimal, totalDeposits: Decimal) -> Decimal:
        return B.dCall(K.loanToDepositRatio, totalLoans, totalDeposits)

    @staticmethod
    def liquidityCoverageRatio(
        highQualityLiquidAssets: Decimal, netCashOutflows30Day: Decimal
    ) -> Decimal:
        return B.dCall(K.liquidityCoverageRatio, highQualityLiquidAssets, netCashOutflows30Day)

    @staticmethod
    def netStableFundingRatio(
        availableStableFunding: Decimal, requiredStableFunding: Decimal
    ) -> Decimal:
        return B.dCall(K.netStableFundingRatio, availableStableFunding, requiredStableFunding)

    @staticmethod
    def tier1CapitalRatio(tier1Capital: Decimal, riskWeightedAssets: Decimal) -> Decimal:
        return B.dCall(K.tier1CapitalRatio, tier1Capital, riskWeightedAssets)

    @staticmethod
    def cet1Ratio(cet1Capital: Decimal, riskWeightedAssets: Decimal) -> Decimal:
        return B.dCall(K.cet1Ratio, cet1Capital, riskWeightedAssets)

    @staticmethod
    def netCashOutflows30Day(
        totalCashOutflows: Decimal, totalCashInflows: Decimal
    ) -> Decimal:
        return B.dCall(K.netCashOutflows30Day, totalCashOutflows, totalCashInflows)

    @staticmethod
    def liquidityCoverageRatioBasel(
        highQualityLiquidAssets: Decimal,
        totalCashOutflows: Decimal,
        totalCashInflows: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.liquidityCoverageRatioBasel,
            highQualityLiquidAssets,
            totalCashOutflows,
            totalCashInflows,
        )

    @staticmethod
    def returnOnRiskWeightedAssets(
        netIncome: Decimal, riskWeightedAssets: Decimal
    ) -> Decimal:
        return B.dCall(K.returnOnRiskWeightedAssets, netIncome, riskWeightedAssets)
