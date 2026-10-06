"""CapitalStructureFormulas — #91–96, #394–405 via ``native.leverage``."""
from __future__ import annotations

from decimal import Decimal
from typing import Tuple

from func.dom.formula.native import bridge as B
from func.dom.formula.native import leverage as K


class CapitalStructureFormulas:
    def __init__(self) -> None:
        raise TypeError("CapitalStructureFormulas is a static utility class")

    @staticmethod
    def degreeOfOperatingLeverage(
        percentChangeEbit: Decimal, percentChangeSales: Decimal
    ) -> Decimal:
        return B.dCall(K.degreeOfOperatingLeverage, percentChangeEbit, percentChangeSales)

    @staticmethod
    def degreeOfFinancialLeverage(
        percentChangeEps: Decimal, percentChangeEbit: Decimal
    ) -> Decimal:
        return B.dCall(K.degreeOfFinancialLeverage, percentChangeEps, percentChangeEbit)

    @staticmethod
    def degreeOfTotalLeverage(dol: Decimal, dfl: Decimal) -> Decimal:
        return B.dCall(K.degreeOfTotalLeverage, dol, dfl)

    @staticmethod
    def earningsPerShare(
        netIncome: Decimal, preferredDividends: Decimal, sharesOutstanding: Decimal
    ) -> Decimal:
        return B.dCall(K.earningsPerShare, netIncome, preferredDividends, sharesOutstanding)

    @staticmethod
    def interestTaxShield(debt: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.interestTaxShield, debt, taxRate)

    @staticmethod
    def presentValueTaxShield(taxRate: Decimal, debt: Decimal) -> Decimal:
        return B.dCall(K.presentValueTaxShield, taxRate, debt)

    @staticmethod
    def degreeOfOperatingLeverageAtPoint(
        contributionMarginTotal: Decimal, ebit: Decimal
    ) -> Decimal:
        return B.dCall(K.degreeOfOperatingLeverageAtPoint, contributionMarginTotal, ebit)

    @staticmethod
    def degreeOfFinancialLeverageAtPoint(ebit: Decimal, interest: Decimal) -> Decimal:
        return B.dCall(K.degreeOfFinancialLeverageAtPoint, ebit, interest)

    @staticmethod
    def breakevenRevenue(fixedCost: Decimal, variableCostRatio: Decimal) -> Decimal:
        return B.dCall(K.breakevenRevenue, fixedCost, variableCostRatio)

    @staticmethod
    def debtToEbitda(totalDebt: Decimal, ebitda: Decimal) -> Decimal:
        return B.dCall(K.debtToEbitda, totalDebt, ebitda)

    @staticmethod
    def netDebtToEbitda(netDebt: Decimal, ebitda: Decimal) -> Decimal:
        return B.dCall(K.netDebtToEbitda, netDebt, ebitda)

    @staticmethod
    def debtServiceCoverageRatio(
        ebitda: Decimal, capex: Decimal, interestPlusPrincipal: Decimal
    ) -> Decimal:
        return B.dCall(K.debtServiceCoverageRatio, ebitda, capex, interestPlusPrincipal)

    @staticmethod
    def fixedChargeCoverageRatio(
        ebit: Decimal, fixedCharges: Decimal, interest: Decimal
    ) -> Decimal:
        return B.dCall(K.fixedChargeCoverageRatio, ebit, fixedCharges, interest)

    @staticmethod
    def financialLeverage(totalAssets: Decimal, equity: Decimal) -> Decimal:
        return B.dCall(K.financialLeverage, totalAssets, equity)

    @staticmethod
    def interestCoverageRatio(ebit: Decimal, interest: Decimal) -> Decimal:
        return B.dCall(K.interestCoverageRatio, ebit, interest)

    @staticmethod
    def combinedLeverageAtPoint(
        contributionMarginTotal: Decimal, ebit: Decimal, interest: Decimal
    ) -> Decimal:
        return B.dCall(K.combinedLeverageAtPoint, contributionMarginTotal, ebit, interest)

    @staticmethod
    def epsWithDebt(
        ebit: Decimal, interest: Decimal, taxRate: Decimal, shares: Decimal
    ) -> Decimal:
        return B.dCall(K.epsWithDebt, ebit, interest, taxRate, shares)

    @staticmethod
    def epsWithoutDebt(ebit: Decimal, taxRate: Decimal, shares: Decimal) -> Decimal:
        return B.dCall(K.epsWithoutDebt, ebit, taxRate, shares)

    @staticmethod
    def syntheticRatingLookup(icr: Decimal, firmType: int) -> Tuple[str, Decimal]:
        """G-06: Synthetic rating + default spread from ICR. Returns (rating, spread)."""
        rating, spread = K.syntheticRatingLookup(float(icr), int(firmType))
        return rating, B.d(str(spread))

    @staticmethod
    def costOfDebtFromRating(
        icr: Decimal, firmType: int, riskFreeRate: Decimal
    ) -> Decimal:
        """G-06: Kd = Rf + Default_Spread(icr, firmType). Returns pre-tax Kd."""
        return B.d(str(K.costOfDebtFromRating(float(icr), int(firmType), float(riskFreeRate))))
