"""CapitalStructureAnalysisFormulas — #456–485 via ``native.scenario``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import scenario as K


class CapitalStructureAnalysisFormulas:
    def __init__(self) -> None:
        raise TypeError("CapitalStructureAnalysisFormulas is a static utility class")

    @staticmethod
    def debtToEquity(debt: Decimal, equity: Decimal) -> Decimal:
        return B.dCall(K.debtToEquity, debt, equity)

    @staticmethod
    def equityToDebt(equity: Decimal, debt: Decimal) -> Decimal:
        return B.dCall(K.equityToDebt, equity, debt)

    @staticmethod
    def debtWeight(debt: Decimal, equity: Decimal) -> Decimal:
        return B.dCall(K.debtWeight, debt, equity)

    @staticmethod
    def equityWeight(debt: Decimal, equity: Decimal) -> Decimal:
        return B.dCall(K.equityWeight, debt, equity)

    @staticmethod
    def modiglianiMillerCostOfEquityWithTaxes(
        unleveredCostOfEquity: Decimal,
        costOfDebt: Decimal,
        debtToEquity: Decimal,
        taxRate: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.modiglianiMillerCostOfEquityWithTaxes,
            unleveredCostOfEquity,
            costOfDebt,
            debtToEquity,
            taxRate,
        )

    @staticmethod
    def waccDebtEquity(
        debt: Decimal,
        equity: Decimal,
        costOfDebt: Decimal,
        costOfEquity: Decimal,
        taxRate: Decimal,
    ) -> Decimal:
        return B.dCall(K.waccDebtEquity, debt, equity, costOfDebt, costOfEquity, taxRate)

    @staticmethod
    def waccAtDebtLevel(
        firmValue: Decimal,
        debt: Decimal,
        costOfDebt: Decimal,
        taxRate: Decimal,
        riskFree: Decimal,
        unleveredBeta: Decimal,
        marketReturn: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.waccAtDebtLevel,
            firmValue,
            debt,
            costOfDebt,
            taxRate,
            riskFree,
            unleveredBeta,
            marketReturn,
        )

    @staticmethod
    def netIncome(
        ebit: Decimal,
        interest: Decimal,
        taxRate: Decimal,
        preferredDividends: Decimal,
    ) -> Decimal:
        return B.dCall(K.netIncome, ebit, interest, taxRate, preferredDividends)

    @staticmethod
    def earningsPerShare(
        ebit: Decimal,
        interest: Decimal,
        taxRate: Decimal,
        preferredDividends: Decimal,
        sharesOutstanding: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.earningsPerShare,
            ebit,
            interest,
            taxRate,
            preferredDividends,
            sharesOutstanding,
        )

    @staticmethod
    def ebitEpsIndifferencePoint(
        interestPlanA: Decimal,
        sharesPlanA: Decimal,
        interestPlanB: Decimal,
        sharesPlanB: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.ebitEpsIndifferencePoint,
            interestPlanA,
            sharesPlanA,
            interestPlanB,
            sharesPlanB,
        )

    @staticmethod
    def interestExpense(costOfDebt: Decimal, debt: Decimal) -> Decimal:
        return B.dCall(K.interestExpense, costOfDebt, debt)

    @staticmethod
    def sharesRepurchased(debtProceeds: Decimal, sharePrice: Decimal) -> Decimal:
        return B.dCall(K.sharesRepurchased, debtProceeds, sharePrice)

    @staticmethod
    def sharesAfterRepurchase(sharesBefore: Decimal, sharesRepurchased: Decimal) -> Decimal:
        return B.dCall(K.sharesAfterRepurchase, sharesBefore, sharesRepurchased)

    @staticmethod
    def epsAccretionPercent(newEps: Decimal, oldEps: Decimal) -> Decimal:
        return B.dCall(K.epsAccretionPercent, newEps, oldEps)

    @staticmethod
    def debtToEnterpriseValue(debt: Decimal, enterpriseValue: Decimal) -> Decimal:
        return B.dCall(K.debtToEnterpriseValue, debt, enterpriseValue)

    @staticmethod
    def netDebtToEnterpriseValue(netDebt: Decimal, enterpriseValue: Decimal) -> Decimal:
        return B.dCall(K.netDebtToEnterpriseValue, netDebt, enterpriseValue)

    @staticmethod
    def equityValueFromFirmValue(firmValue: Decimal, debt: Decimal) -> Decimal:
        return B.dCall(K.equityValueFromFirmValue, firmValue, debt)

    @staticmethod
    def firmValueFromCapital(debt: Decimal, equity: Decimal) -> Decimal:
        return B.dCall(K.firmValueFromCapital, debt, equity)

    @staticmethod
    def returnOnEquity(netIncome: Decimal, equity: Decimal) -> Decimal:
        return B.dCall(K.returnOnEquity, netIncome, equity)

    @staticmethod
    def degreeOfFinancialLeverageAtPoint(ebit: Decimal, interest: Decimal) -> Decimal:
        return B.dCall(K.degreeOfFinancialLeverageAtPoint, ebit, interest)

    @staticmethod
    def percentChangeEpsFromEbit(percentChangeEbit: Decimal, dfl: Decimal) -> Decimal:
        return B.dCall(K.percentChangeEpsFromEbit, percentChangeEbit, dfl)

    @staticmethod
    def modiglianiMillerValueWithTaxes(
        unleveredValue: Decimal,
        taxRate: Decimal,
        debt: Decimal,
    ) -> Decimal:
        return B.dCall(K.modiglianiMillerValueWithTaxes, unleveredValue, taxRate, debt)

    @staticmethod
    def costOfEquityAtDebtToEquity(
        unleveredBeta: Decimal,
        debtToEquity: Decimal,
        taxRate: Decimal,
        riskFree: Decimal,
        marketReturn: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.costOfEquityAtDebtToEquity,
            unleveredBeta,
            debtToEquity,
            taxRate,
            riskFree,
            marketReturn,
        )

    @staticmethod
    def financialBreakevenEbit(
        interest: Decimal,
        preferredDividends: Decimal,
        taxRate: Decimal,
    ) -> Decimal:
        return B.dCall(K.financialBreakevenEbit, interest, preferredDividends, taxRate)

    @staticmethod
    def cashFlowToCreditors(interestPaid: Decimal, netNewBorrowing: Decimal) -> Decimal:
        return B.dCall(K.cashFlowToCreditors, interestPaid, netNewBorrowing)

    @staticmethod
    def cashFlowToStockholders(dividendsPaid: Decimal, netNewEquity: Decimal) -> Decimal:
        return B.dCall(K.cashFlowToStockholders, dividendsPaid, netNewEquity)

    @staticmethod
    def equityMultiplierFromDebtToEquity(debtToEquity: Decimal) -> Decimal:
        return B.dCall(K.equityMultiplierFromDebtToEquity, debtToEquity)

    @staticmethod
    def targetDebtFromLeverageRatio(targetDebtWeight: Decimal, firmValue: Decimal) -> Decimal:
        return B.dCall(K.targetDebtFromLeverageRatio, targetDebtWeight, firmValue)

    @staticmethod
    def distressProbability(ebit: Decimal, interest: Decimal) -> Decimal:
        return B.dCall(K.distressProbability, ebit, interest)

    @staticmethod
    def degreeOfOperatingLeverageAtPoint(contributionMargin: Decimal, ebit: Decimal) -> Decimal:
        return B.dCall(K.degreeOfOperatingLeverageAtPoint, contributionMargin, ebit)
