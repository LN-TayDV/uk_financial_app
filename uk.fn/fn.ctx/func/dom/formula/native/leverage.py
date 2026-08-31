"""Capital structure / leverage kernels — numpy (#91–96, #394–405)."""
from __future__ import annotations


def degreeOfOperatingLeverage(
    percentChangeEbit: float, percentChangeSales: float
) -> float:
    return float(percentChangeEbit / percentChangeSales)


def degreeOfFinancialLeverage(
    percentChangeEps: float, percentChangeEbit: float
) -> float:
    return float(percentChangeEps / percentChangeEbit)


def degreeOfTotalLeverage(dol: float, dfl: float) -> float:
    return float(dol * dfl)


def earningsPerShare(
    netIncome: float, preferredDividends: float, sharesOutstanding: float
) -> float:
    return float((netIncome - preferredDividends) / sharesOutstanding)


def interestTaxShield(debt: float, taxRate: float) -> float:
    return float(debt * taxRate)


def presentValueTaxShield(taxRate: float, debt: float) -> float:
    return float(taxRate * debt)


def degreeOfOperatingLeverageAtPoint(
    contributionMarginTotal: float, ebit: float
) -> float:
    return float(contributionMarginTotal / ebit)


def degreeOfFinancialLeverageAtPoint(ebit: float, interest: float) -> float:
    return float(ebit / (ebit - interest))


def breakevenRevenue(fixedCost: float, variableCostRatio: float) -> float:
    return float(fixedCost / (1.0 - variableCostRatio))


def debtToEbitda(totalDebt: float, ebitda: float) -> float:
    return float(totalDebt / ebitda)


def netDebtToEbitda(netDebt: float, ebitda: float) -> float:
    return float(netDebt / ebitda)


def debtServiceCoverageRatio(
    ebitda: float, capex: float, interestPlusPrincipal: float
) -> float:
    return float((ebitda - capex) / interestPlusPrincipal)


def fixedChargeCoverageRatio(ebit: float, fixedCharges: float, interest: float) -> float:
    return float((ebit + fixedCharges) / (fixedCharges + interest))


def financialLeverage(totalAssets: float, equity: float) -> float:
    return float(totalAssets / equity)


def interestCoverageRatio(ebit: float, interest: float) -> float:
    return float(ebit / interest)


def combinedLeverageAtPoint(
    contributionMarginTotal: float, ebit: float, interest: float
) -> float:
    dol = degreeOfOperatingLeverageAtPoint(contributionMarginTotal, ebit)
    dfl = degreeOfFinancialLeverageAtPoint(ebit, interest)
    return degreeOfTotalLeverage(dol, dfl)


def epsWithDebt(ebit: float, interest: float, taxRate: float, shares: float) -> float:
    ni = (ebit - interest) * (1.0 - taxRate)
    return float(ni / shares)


def epsWithoutDebt(ebit: float, taxRate: float, shares: float) -> float:
    return float(ebit * (1.0 - taxRate) / shares)
