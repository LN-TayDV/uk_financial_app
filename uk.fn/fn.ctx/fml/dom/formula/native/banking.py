"""Banking metrics kernels — numpy (#276–285)."""
from __future__ import annotations


def netInterestMargin(
    interestIncome: float, interestExpense: float, averageEarningAssets: float
) -> float:
    return float((interestIncome - interestExpense) / averageEarningAssets)


def netInterestIncome(interestIncome: float, interestExpense: float) -> float:
    return float(interestIncome - interestExpense)


def costToIncomeRatio(operatingCosts: float, operatingIncome: float) -> float:
    return float(operatingCosts / operatingIncome)


def loanToDepositRatio(totalLoans: float, totalDeposits: float) -> float:
    return float(totalLoans / totalDeposits)


def liquidityCoverageRatio(
    highQualityLiquidAssets: float, netCashOutflows30Day: float
) -> float:
    return float(highQualityLiquidAssets / netCashOutflows30Day)


def netStableFundingRatio(
    availableStableFunding: float, requiredStableFunding: float
) -> float:
    return float(availableStableFunding / requiredStableFunding)


def tier1CapitalRatio(tier1Capital: float, riskWeightedAssets: float) -> float:
    return float(tier1Capital / riskWeightedAssets)


def cet1Ratio(cet1Capital: float, riskWeightedAssets: float) -> float:
    return tier1CapitalRatio(cet1Capital, riskWeightedAssets)


def netCashOutflows30Day(totalCashOutflows: float, totalCashInflows: float) -> float:
    cappedInflows = min(totalCashInflows, 0.75 * totalCashOutflows)
    return float(max(0.0, totalCashOutflows - cappedInflows))


def liquidityCoverageRatioBasel(
    highQualityLiquidAssets: float,
    totalCashOutflows: float,
    totalCashInflows: float,
) -> float:
    return liquidityCoverageRatio(
        highQualityLiquidAssets,
        netCashOutflows30Day(totalCashOutflows, totalCashInflows),
    )


def returnOnRiskWeightedAssets(netIncome: float, riskWeightedAssets: float) -> float:
    return float(netIncome / riskWeightedAssets)
