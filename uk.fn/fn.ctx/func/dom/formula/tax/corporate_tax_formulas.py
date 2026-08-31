"""CorporateTaxFormulas — #186–205 via ``native.tax``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import tax as K


class CorporateTaxFormulas:
    def __init__(self) -> None:
        raise TypeError("CorporateTaxFormulas is a static utility class")

    @staticmethod
    def effectiveTaxRate(taxes: Decimal, pretaxIncome: Decimal) -> Decimal:
        return B.dCall(K.effectiveTaxRate, taxes, pretaxIncome)

    @staticmethod
    def cashTaxRate(cashTaxes: Decimal, pretaxIncome: Decimal) -> Decimal:
        return B.dCall(K.cashTaxRate, cashTaxes, pretaxIncome)

    @staticmethod
    def nopat(ebit: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.nopat, ebit, taxRate)

    @staticmethod
    def interestTaxShield(interest: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.interestTaxShield, interest, taxRate)

    @staticmethod
    def depreciationTaxShield(depreciation: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.depreciationTaxShield, depreciation, taxRate)

    @staticmethod
    def presentValueInterestTaxShieldPerpetuity(taxRate: Decimal, debt: Decimal) -> Decimal:
        return B.dCall(K.presentValueInterestTaxShieldPerpetuity, taxRate, debt)

    @staticmethod
    def presentValueInterestTaxShieldFinite(
        taxRate: Decimal, debt: Decimal, costOfDebt: Decimal, periods: int
    ) -> Decimal:
        return B.dCall(
            K.presentValueInterestTaxShieldFinite, taxRate, debt, costOfDebt, periods
        )

    @staticmethod
    def afterTaxCostOfDebt(costOfDebt: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.afterTaxCostOfDebt, costOfDebt, taxRate)

    @staticmethod
    def taxableIncome(ebit: Decimal, interest: Decimal) -> Decimal:
        return B.dCall(K.taxableIncome, ebit, interest)

    @staticmethod
    def taxesPayable(taxableIncome: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.taxesPayable, taxableIncome, taxRate)

    @staticmethod
    def nolCarryforwardValue(netOperatingLoss: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.nolCarryforwardValue, netOperatingLoss, taxRate)

    @staticmethod
    def cashTaxesPaid(
        bookTaxExpense: Decimal,
        changeInDeferredTaxLiability: Decimal,
        changeInDeferredTaxAsset: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.cashTaxesPaid,
            bookTaxExpense,
            changeInDeferredTaxLiability,
            changeInDeferredTaxAsset,
        )

    @staticmethod
    def dividendTaxDrag(dividend: Decimal, dividendTaxRate: Decimal) -> Decimal:
        return B.dCall(K.dividendTaxDrag, dividend, dividendTaxRate)

    @staticmethod
    def millerTaxAdvantageFactor(
        corporateTaxRate: Decimal,
        personalEquityTaxRate: Decimal,
        personalDebtTaxRate: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.millerTaxAdvantageFactor,
            corporateTaxRate,
            personalEquityTaxRate,
            personalDebtTaxRate,
        )

    @staticmethod
    def apvTaxShieldComponent(pvInterestTaxShields: Decimal) -> Decimal:
        return B.dCall(K.apvTaxShieldComponent, pvInterestTaxShields)

    @staticmethod
    def capitalGainsTax(gain: Decimal, capitalGainsTaxRate: Decimal) -> Decimal:
        return B.dCall(K.capitalGainsTax, gain, capitalGainsTaxRate)

    @staticmethod
    def afterTaxSalvageValue(
        salvageValue: Decimal, bookValue: Decimal, taxRate: Decimal
    ) -> Decimal:
        return B.dCall(K.afterTaxSalvageValue, salvageValue, bookValue, taxRate)

    @staticmethod
    def afterTaxSalvageValueSimple(salvageValue: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.afterTaxSalvageValueSimple, salvageValue, taxRate)

    @staticmethod
    def afterTaxOperatingCashFlow(
        ebit: Decimal, depreciation: Decimal, taxRate: Decimal
    ) -> Decimal:
        return B.dCall(K.afterTaxOperatingCashFlow, ebit, depreciation, taxRate)

    @staticmethod
    def marginalTaxRate(taxableIncomeBracketRate: Decimal) -> Decimal:
        return B.dCall(K.marginalTaxRate, taxableIncomeBracketRate)

    @staticmethod
    def transferPriceWithMarkup(cost: Decimal, markupRate: Decimal) -> Decimal:
        return B.dCall(K.transferPriceWithMarkup, cost, markupRate)
