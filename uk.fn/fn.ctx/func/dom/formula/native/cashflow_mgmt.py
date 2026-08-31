"""Cash-flow management kernels — numpy (#165–185)."""
from __future__ import annotations

import numpy as np


def freeCashFlowToFirm(
    ebit: float, taxRate: float, depreciation: float, changeNwc: float, capex: float
) -> float:
    nopat = ebit * (1.0 - taxRate)
    return float(nopat + depreciation - changeNwc - capex)


def freeCashFlowToEquity(
    fcff: float, interest: float, taxRate: float, netBorrowing: float
) -> float:
    return float(fcff - interest * (1.0 - taxRate) + netBorrowing)


def operatingCashFlowRatio(ocf: float, currentLiabilities: float) -> float:
    return float(ocf / currentLiabilities)


def cashFlowMargin(ocf: float, sales: float) -> float:
    return float(ocf / sales)


def cashFlowToDebt(ocf: float, totalDebt: float) -> float:
    return float(ocf / totalDebt)


def cashInterestCoverage(ocf: float, interestPaid: float) -> float:
    return float((ocf + interestPaid) / interestPaid)


def cashConversionEfficiency(ocf: float, netIncome: float) -> float:
    return float(ocf / netIncome)


def defensiveIntervalRatio(liquidAssets: float, dailyCashOutflow: float) -> float:
    return float(liquidAssets / dailyCashOutflow)


def cashBurnRate(beginningCash: float, endingCash: float, months: int) -> float:
    return float((beginningCash - endingCash) / months)


def cashRunwayMonths(cash: float, monthlyBurnRate: float) -> float:
    return float(cash / monthlyBurnRate)


def dividendCoverageCash(ocf: float, dividendsPaid: float) -> float:
    return float(ocf / dividendsPaid)


def capexToDepreciation(capex: float, depreciation: float) -> float:
    return float(capex / depreciation)


def reinvestmentRate(capex: float, changeNwc: float, ocf: float) -> float:
    return float((capex + changeNwc) / ocf)


def cashFlowAtRisk(meanCashFlow: float, stdDevCashFlow: float, zScore: float) -> float:
    return float(meanCashFlow - zScore * stdDevCashFlow)


def netDebt(totalDebt: float, cash: float) -> float:
    return float(totalDebt - cash)


def millerOrrSpread(
    transactionCost: float, cashFlowVariance: float, opportunityCost: float
) -> float:
    numerator = 3.0 * transactionCost * cashFlowVariance
    return float(3.0 * np.cbrt(numerator / (4.0 * opportunityCost)))


def millerOrrReturnPoint(lowerLimit: float, spread: float) -> float:
    return float(lowerLimit + spread / 3.0)


def millerOrrUpperLimit(lowerLimit: float, spread: float) -> float:
    return float(lowerLimit + spread)


def cashFlowIdentityResidual(
    operatingCff: float, investingCff: float, financingCff: float, changeInCash: float
) -> float:
    return float(operatingCff + investingCff + financingCff - changeInCash)


def qualityOfEarnings(ocf: float, netIncome: float) -> float:
    return cashConversionEfficiency(ocf, netIncome)


def netWorkingCapital(currentAssets: float, currentLiabilities: float) -> float:
    return float(currentAssets - currentLiabilities)
