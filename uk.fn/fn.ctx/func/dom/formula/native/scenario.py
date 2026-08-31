"""Capital-structure / scenario kernels — numpy (#456–510 helpers)."""
from __future__ import annotations

from typing import Sequence

import numpy as np

from func.dom.formula.native.apv import distressProbabilityFromInterestCoverage
from func.dom.formula.native.capital import capmExpectedReturn, leveredBeta
from func.dom.formula.native.leverage import (
    degreeOfFinancialLeverageAtPoint,
    degreeOfOperatingLeverageAtPoint,
    interestCoverageRatio,
)


def debtToEquity(debt: float, equity: float) -> float:
    return float(debt / equity)


def equityToDebt(equity: float, debt: float) -> float:
    return float(equity / debt)


def debtWeight(debt: float, equity: float) -> float:
    return float(debt / (debt + equity))


def equityWeight(debt: float, equity: float) -> float:
    return float(equity / (debt + equity))


def modiglianiMillerCostOfEquityWithTaxes(
    unleveredCostOfEquity: float,
    costOfDebt: float,
    debtToEquityValue: float,
    taxRate: float,
) -> float:
    spread = (unleveredCostOfEquity - costOfDebt) * (1.0 - taxRate)
    return float(unleveredCostOfEquity + debtToEquityValue * spread)


def waccDebtEquity(
    debt: float,
    equity: float,
    costOfDebt: float,
    costOfEquity: float,
    taxRate: float,
) -> float:
    v = debt + equity
    return float(debt / v * costOfDebt * (1.0 - taxRate) + equity / v * costOfEquity)


def waccAtDebtLevel(
    firmValue: float,
    debt: float,
    costOfDebt: float,
    taxRate: float,
    riskFree: float,
    unleveredBeta: float,
    marketReturn: float,
) -> float:
    equity = firmValue - debt
    de = debtToEquity(debt, equity)
    betaL = leveredBeta(unleveredBeta, taxRate, de)
    re = capmExpectedReturn(riskFree, betaL, marketReturn)
    return waccDebtEquity(debt, equity, costOfDebt, re, taxRate)


def netIncome(
    ebit: float, interest: float, taxRate: float, preferredDividends: float
) -> float:
    return float((ebit - interest) * (1.0 - taxRate) - preferredDividends)


def earningsPerShare(
    ebit: float,
    interest: float,
    taxRate: float,
    preferredDividends: float,
    sharesOutstanding: float,
) -> float:
    return float(netIncome(ebit, interest, taxRate, preferredDividends) / sharesOutstanding)


def ebitEpsIndifferencePoint(
    interestPlanA: float,
    sharesPlanA: float,
    interestPlanB: float,
    sharesPlanB: float,
) -> float:
    shareRatio = sharesPlanA / sharesPlanB
    numerator = interestPlanA - shareRatio * interestPlanB
    denominator = 1.0 - shareRatio
    return float(numerator / denominator)


def interestExpense(costOfDebt: float, debt: float) -> float:
    return float(costOfDebt * debt)


def sharesRepurchased(debtProceeds: float, sharePrice: float) -> float:
    return float(debtProceeds / sharePrice)


def sharesAfterRepurchase(sharesBefore: float, sharesRepurchasedValue: float) -> float:
    return float(sharesBefore - sharesRepurchasedValue)


def epsAccretionPercent(newEps: float, oldEps: float) -> float:
    return float((newEps - oldEps) / oldEps)


def debtToEnterpriseValue(debt: float, enterpriseValue: float) -> float:
    return float(debt / enterpriseValue)


def netDebtToEnterpriseValue(netDebt: float, enterpriseValue: float) -> float:
    return float(netDebt / enterpriseValue)


def equityValueFromFirmValue(firmValue: float, debt: float) -> float:
    return float(firmValue - debt)


def firmValueFromCapital(debt: float, equity: float) -> float:
    return float(debt + equity)


def returnOnEquity(netIncomeValue: float, equity: float) -> float:
    return float(netIncomeValue / equity)


def percentChangeEpsFromEbit(percentChangeEbit: float, dfl: float) -> float:
    return float(percentChangeEbit * dfl)


def modiglianiMillerValueWithTaxes(
    unleveredValue: float, taxRate: float, debt: float
) -> float:
    return float(unleveredValue + taxRate * debt)


def costOfEquityAtDebtToEquity(
    unleveredBetaValue: float,
    debtToEquityValue: float,
    taxRate: float,
    riskFree: float,
    marketReturn: float,
) -> float:
    betaL = leveredBeta(unleveredBetaValue, taxRate, debtToEquityValue)
    return capmExpectedReturn(riskFree, betaL, marketReturn)


def financialBreakevenEbit(
    interest: float, preferredDividends: float, taxRate: float
) -> float:
    return float(interest + preferredDividends / (1.0 - taxRate))


def cashFlowToCreditors(interestPaid: float, netNewBorrowing: float) -> float:
    return float(interestPaid - netNewBorrowing)


def cashFlowToStockholders(dividendsPaid: float, netNewEquity: float) -> float:
    return float(dividendsPaid - netNewEquity)


def equityMultiplierFromDebtToEquity(debtToEquityValue: float) -> float:
    return float(1.0 + debtToEquityValue)


def targetDebtFromLeverageRatio(targetDebtWeight: float, firmValue: float) -> float:
    return float(targetDebtWeight * firmValue)


def distressProbability(ebit: float, interest: float) -> float:
    if interest == 0:
        return 0.03
    return distressProbabilityFromInterestCoverage(interestCoverageRatio(ebit, interest))


# re-export leverage helpers used by CS analysis façade
degreeOfFinancialLeverageAtPoint = degreeOfFinancialLeverageAtPoint
degreeOfOperatingLeverageAtPoint = degreeOfOperatingLeverageAtPoint


def ebitStressGrid(baseEbit: float, shocks: Sequence[float]) -> list[float]:
    s = np.asarray(shocks, dtype=np.float64)
    return (float(baseEbit) * s).astype(float).tolist()


def apvBatch(
    unleveredValues: Sequence[float],
    taxRate: float,
    debtLevels: Sequence[float],
) -> list[float]:
    vu = np.asarray(unleveredValues, dtype=np.float64)
    d = np.asarray(debtLevels, dtype=np.float64)
    if vu.shape != d.shape:
        raise ValueError("scenario length mismatch")
    return (vu + taxRate * d).astype(float).tolist()


def scaleCovariance(
    covarianceMatrix: Sequence[Sequence[float]], volatilityMultiplier: float
) -> list[list[float]]:
    cov = np.asarray(covarianceMatrix, dtype=np.float64)
    f2 = volatilityMultiplier * volatilityMultiplier
    return (cov * f2).astype(float).tolist()


def scaleArray(values: Sequence[float], factor: float) -> list[float]:
    return (np.asarray(values, dtype=np.float64) * factor).astype(float).tolist()


def rebalanceTurnoverRatio(totalRebalanceNotional: float, portfolioValue: float) -> float:
    return float(totalRebalanceNotional / (2.0 * portfolioValue))
