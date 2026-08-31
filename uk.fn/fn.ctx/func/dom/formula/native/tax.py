"""Corporate tax kernels — numpy (#186–205)."""
from __future__ import annotations

import numpy as np


def effectiveTaxRate(taxes: float, pretaxIncome: float) -> float:
    return float(taxes / pretaxIncome)


def cashTaxRate(cashTaxes: float, pretaxIncome: float) -> float:
    return float(cashTaxes / pretaxIncome)


def nopat(ebit: float, taxRate: float) -> float:
    return float(ebit * (1.0 - taxRate))


def interestTaxShield(interest: float, taxRate: float) -> float:
    return float(interest * taxRate)


def depreciationTaxShield(depreciation: float, taxRate: float) -> float:
    return float(depreciation * taxRate)


def presentValueInterestTaxShieldPerpetuity(taxRate: float, debt: float) -> float:
    return float(taxRate * debt)


def presentValueInterestTaxShieldFinite(
    taxRate: float, debt: float, costOfDebt: float, periods: int
) -> float:
    discount = 1.0 / np.power(1.0 + costOfDebt, periods)
    annuityFactor = (1.0 - discount) / costOfDebt
    return float(taxRate * debt * annuityFactor)


def afterTaxCostOfDebt(costOfDebt: float, taxRate: float) -> float:
    return float(costOfDebt * (1.0 - taxRate))


def taxableIncome(ebit: float, interest: float) -> float:
    return float(ebit - interest)


def taxesPayable(taxableIncomeValue: float, taxRate: float) -> float:
    if taxableIncomeValue <= 0:
        return 0.0
    return float(taxableIncomeValue * taxRate)


def nolCarryforwardValue(netOperatingLoss: float, taxRate: float) -> float:
    return float(netOperatingLoss * taxRate)


def cashTaxesPaid(
    bookTaxExpense: float,
    changeInDeferredTaxLiability: float,
    changeInDeferredTaxAsset: float,
) -> float:
    return float(
        bookTaxExpense - (changeInDeferredTaxLiability - changeInDeferredTaxAsset)
    )


def dividendTaxDrag(dividend: float, dividendTaxRate: float) -> float:
    return float(dividend * dividendTaxRate)


def millerTaxAdvantageFactor(
    corporateTaxRate: float,
    personalEquityTaxRate: float,
    personalDebtTaxRate: float,
) -> float:
    num = (1.0 - corporateTaxRate) - (1.0 - personalEquityTaxRate) * corporateTaxRate
    den = 1.0 - personalDebtTaxRate
    return float(num / den)


def apvTaxShieldComponent(pvInterestTaxShields: float) -> float:
    return float(pvInterestTaxShields)


def capitalGainsTax(gain: float, capitalGainsTaxRate: float) -> float:
    return float(max(0.0, gain * capitalGainsTaxRate))


def afterTaxSalvageValue(salvageValue: float, bookValue: float, taxRate: float) -> float:
    gain = max(0.0, salvageValue - bookValue)
    return float(salvageValue - gain * taxRate)


def afterTaxSalvageValueSimple(salvageValue: float, taxRate: float) -> float:
    return float(salvageValue * (1.0 - taxRate))


def afterTaxOperatingCashFlow(ebit: float, depreciation: float, taxRate: float) -> float:
    return float(ebit * (1.0 - taxRate) + depreciation * taxRate)


def marginalTaxRate(taxableIncomeBracketRate: float) -> float:
    return float(taxableIncomeBracketRate)


def transferPriceWithMarkup(cost: float, markupRate: float) -> float:
    return float(cost * (1.0 + markupRate))
