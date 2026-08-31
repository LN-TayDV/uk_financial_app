"""FinancialStatementsFormulas — Ross #1–10 via ``native.statements``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import statements as K


class FinancialStatementsFormulas:
    def __init__(self) -> None:
        raise TypeError("FinancialStatementsFormulas is a static utility class")

    @staticmethod
    def netWorkingCapital(currentAssets: Decimal, currentLiabilities: Decimal) -> Decimal:
        return B.dCall(K.nwc, currentAssets, currentLiabilities)

    @staticmethod
    def changeInNetWorkingCapital(endingNwc: Decimal, beginningNwc: Decimal) -> Decimal:
        return B.dCall(K.deltaNwcScalar, endingNwc, beginningNwc)

    @staticmethod
    def operatingCashFlow(ebit: Decimal, depreciation: Decimal, taxes: Decimal) -> Decimal:
        return B.dCall(K.ocfLegacy, ebit, depreciation, taxes)

    @staticmethod
    def operatingCashFlowAfterTax(
        ebit: Decimal, taxRate: Decimal, depreciation: Decimal
    ) -> Decimal:
        return B.dCall(K.ocfRoss, ebit, taxRate, depreciation)

    @staticmethod
    def cashFlowFromAssets(
        ocf: Decimal, netCapitalSpending: Decimal, changeNwc: Decimal
    ) -> Decimal:
        return B.dCall(K.cashFlowFromAssets, ocf, netCapitalSpending, changeNwc)

    @staticmethod
    def cashFlowToCreditors(interestPaid: Decimal, netNewBorrowing: Decimal) -> Decimal:
        return B.dCall(K.cashFlowToCreditors, interestPaid, netNewBorrowing)

    @staticmethod
    def cashFlowToStockholders(dividends: Decimal, netNewEquityRaised: Decimal) -> Decimal:
        return B.dCall(K.cashFlowToStockholders, dividends, netNewEquityRaised)

    @staticmethod
    def netCapitalSpending(
        endingNfa: Decimal, beginningNfa: Decimal, depreciation: Decimal
    ) -> Decimal:
        return B.dCall(K.netCapitalSpending, endingNfa, beginningNfa, depreciation)

    @staticmethod
    def taxShield(depreciation: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.taxShield, depreciation, taxRate)

    @staticmethod
    def freeCashFlow(ocf: Decimal, capitalSpending: Decimal, changeNwc: Decimal) -> Decimal:
        return B.dCall(K.freeCashFlow, ocf, capitalSpending, changeNwc)
