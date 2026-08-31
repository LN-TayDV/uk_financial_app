"""Cost of capital / CAPM / WACC — float (#81–90)."""
from __future__ import annotations


def capmExpectedReturn(riskFree: float, beta: float, marketReturn: float) -> float:
    """#81 / #87"""
    return float(riskFree + beta * (marketReturn - riskFree))


def costOfDebt(interest: float, marketValueDebt: float) -> float:
    return float(interest / marketValueDebt)


def afterTaxCostOfDebt(costDebt: float, taxRate: float) -> float:
    return float(costDebt * (1.0 - taxRate))


def costOfPreferred(preferredDividend: float, preferredPrice: float) -> float:
    return float(preferredDividend / preferredPrice)


def costOfEquityDdm(dividend1: float, price0: float, growth: float) -> float:
    return float(dividend1 / price0 + growth)


def wacc(
    weightDebt: float,
    costDebt: float,
    taxRate: float,
    weightPreferred: float,
    costPreferred: float,
    weightEquity: float,
    costEquity: float,
) -> float:
    """#88"""
    return float(
        weightDebt * costDebt * (1.0 - taxRate)
        + weightPreferred * costPreferred
        + weightEquity * costEquity
    )


def unleveredBeta(leveredBeta: float, taxRate: float, debtToEquity: float) -> float:
    factor = 1.0 + (1.0 - taxRate) * debtToEquity
    return float(leveredBeta / factor)


def leveredBeta(unlevered: float, taxRate: float, debtToEquity: float) -> float:
    factor = 1.0 + (1.0 - taxRate) * debtToEquity
    return float(unlevered * factor)
