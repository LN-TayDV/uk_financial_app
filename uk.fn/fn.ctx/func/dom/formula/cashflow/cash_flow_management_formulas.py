"""CashFlowManagementFormulas — Cash flow management (#165–185) via ``native.cashflow_mgmt``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import cashflow_mgmt as K


class CashFlowManagementFormulas:
    def __init__(self) -> None:
        raise TypeError("CashFlowManagementFormulas is a static utility class")

    @staticmethod
    def freeCashFlowToFirm(ebit: Decimal, taxRate: Decimal, depreciation: Decimal, changeNwc: Decimal,
                           capex: Decimal) -> Decimal:
        return B.dCall(K.freeCashFlowToFirm, ebit, taxRate, depreciation, changeNwc, capex)

    @staticmethod
    def freeCashFlowToEquity(fcff: Decimal, interest: Decimal, taxRate: Decimal, netBorrowing: Decimal) -> Decimal:
        return B.dCall(K.freeCashFlowToEquity, fcff, interest, taxRate, netBorrowing)

    @staticmethod
    def operatingCashFlowRatio(ocf: Decimal, currentLiabilities: Decimal) -> Decimal:
        return B.dCall(K.operatingCashFlowRatio, ocf, currentLiabilities)

    @staticmethod
    def cashFlowMargin(ocf: Decimal, sales: Decimal) -> Decimal:
        return B.dCall(K.cashFlowMargin, ocf, sales)

    @staticmethod
    def cashFlowToDebt(ocf: Decimal, totalDebt: Decimal) -> Decimal:
        return B.dCall(K.cashFlowToDebt, ocf, totalDebt)

    @staticmethod
    def cashInterestCoverage(ocf: Decimal, interestPaid: Decimal) -> Decimal:
        return B.dCall(K.cashInterestCoverage, ocf, interestPaid)

    @staticmethod
    def cashConversionEfficiency(ocf: Decimal, netIncome: Decimal) -> Decimal:
        return B.dCall(K.cashConversionEfficiency, ocf, netIncome)

    @staticmethod
    def defensiveIntervalRatio(liquidAssets: Decimal, dailyCashOutflow: Decimal) -> Decimal:
        return B.dCall(K.defensiveIntervalRatio, liquidAssets, dailyCashOutflow)

    @staticmethod
    def cashBurnRate(beginningCash: Decimal, endingCash: Decimal, months: int) -> Decimal:
        return B.dCall(K.cashBurnRate, beginningCash, endingCash, months)

    @staticmethod
    def cashRunwayMonths(cash: Decimal, monthlyBurnRate: Decimal) -> Decimal:
        return B.dCall(K.cashRunwayMonths, cash, monthlyBurnRate)

    @staticmethod
    def dividendCoverageCash(ocf: Decimal, dividendsPaid: Decimal) -> Decimal:
        return B.dCall(K.dividendCoverageCash, ocf, dividendsPaid)

    @staticmethod
    def capexToDepreciation(capex: Decimal, depreciation: Decimal) -> Decimal:
        return B.dCall(K.capexToDepreciation, capex, depreciation)

    @staticmethod
    def reinvestmentRate(capex: Decimal, changeNwc: Decimal, ocf: Decimal) -> Decimal:
        return B.dCall(K.reinvestmentRate, capex, changeNwc, ocf)

    @staticmethod
    def cashFlowAtRisk(meanCashFlow: Decimal, stdDevCashFlow: Decimal, zScore: Decimal) -> Decimal:
        return B.dCall(K.cashFlowAtRisk, meanCashFlow, stdDevCashFlow, zScore)

    @staticmethod
    def netDebt(totalDebt: Decimal, cash: Decimal) -> Decimal:
        return B.dCall(K.netDebt, totalDebt, cash)

    @staticmethod
    def millerOrrSpread(transactionCost: Decimal, cashFlowVariance: Decimal, opportunityCost: Decimal) -> Decimal:
        return B.dCall(K.millerOrrSpread, transactionCost, cashFlowVariance, opportunityCost)

    @staticmethod
    def millerOrrReturnPoint(lowerLimit: Decimal, spread: Decimal) -> Decimal:
        return B.dCall(K.millerOrrReturnPoint, lowerLimit, spread)

    @staticmethod
    def millerOrrUpperLimit(lowerLimit: Decimal, spread: Decimal) -> Decimal:
        return B.dCall(K.millerOrrUpperLimit, lowerLimit, spread)

    @staticmethod
    def cashFlowIdentityResidual(operatingCff: Decimal, investingCff: Decimal, financingCff: Decimal,
                                 changeInCash: Decimal) -> Decimal:
        return B.dCall(K.cashFlowIdentityResidual, operatingCff, investingCff, financingCff, changeInCash)

    @staticmethod
    def qualityOfEarnings(ocf: Decimal, netIncome: Decimal) -> Decimal:
        return B.dCall(K.qualityOfEarnings, ocf, netIncome)

    @staticmethod
    def netWorkingCapital(currentAssets: Decimal, currentLiabilities: Decimal) -> Decimal:
        return B.dCall(K.netWorkingCapital, currentAssets, currentLiabilities)
