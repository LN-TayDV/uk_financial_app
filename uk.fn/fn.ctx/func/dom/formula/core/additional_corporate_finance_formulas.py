"""AdditionalCorporateFinanceFormulas — #117–150+ via ``native.additional``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import additional as K
from func.dom.formula.native import bridge as B


class AdditionalCorporateFinanceFormulas:
    def __init__(self) -> None:
        raise TypeError("AdditionalCorporateFinanceFormulas is a static utility class")

    @staticmethod
    def enterpriseValue(equity: Decimal, debt: Decimal, cash: Decimal) -> Decimal:
        return B.dCall(K.enterpriseValue, equity, debt, cash)

    @staticmethod
    def ebitda(ebit: Decimal, depreciation: Decimal, amortization: Decimal) -> Decimal:
        return B.dCall(K.ebitda, ebit, depreciation, amortization)

    @staticmethod
    def freeCashFlowToFirm(
        ebit: Decimal,
        taxRate: Decimal,
        depreciation: Decimal,
        changeNwc: Decimal,
        capex: Decimal,
    ) -> Decimal:
        return B.dCall(K.freeCashFlowToFirm, ebit, taxRate, depreciation, changeNwc, capex)

    @staticmethod
    def freeCashFlowToEquity(
        fcff: Decimal, interest: Decimal, taxRate: Decimal, netBorrowing: Decimal
    ) -> Decimal:
        return B.dCall(K.freeCashFlowToEquity, fcff, interest, taxRate, netBorrowing)

    @staticmethod
    def economicProfit(nopat: Decimal, capital: Decimal, wacc: Decimal) -> Decimal:
        return B.dCall(K.economicProfit, nopat, capital, wacc)

    @staticmethod
    def nopat(ebit: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.nopat, ebit, taxRate)

    @staticmethod
    def bookValuePerShare(equity: Decimal, shares: Decimal) -> Decimal:
        return B.dCall(K.bookValuePerShare, equity, shares)

    @staticmethod
    def marketCap(price: Decimal, shares: Decimal) -> Decimal:
        return B.dCall(K.marketCap, price, shares)

    @staticmethod
    def pegRatio(peRatio: Decimal, growth: Decimal) -> Decimal:
        return B.dCall(K.pegRatio, peRatio, growth)

    @staticmethod
    def debtRatio(debt: Decimal, assets: Decimal) -> Decimal:
        return B.dCall(K.debtRatio, debt, assets)

    @staticmethod
    def debtToEquity(debt: Decimal, equity: Decimal) -> Decimal:
        return B.dCall(K.debtToEquity, debt, equity)

    @staticmethod
    def timesInterestEarned(ebit: Decimal, interest: Decimal) -> Decimal:
        return B.dCall(K.timesInterestEarned, ebit, interest)

    @staticmethod
    def cashCoverage(ebit: Decimal, depreciation: Decimal, interest: Decimal) -> Decimal:
        return B.dCall(K.cashCoverage, ebit, depreciation, interest)

    @staticmethod
    def grossMargin(sales: Decimal, cogs: Decimal) -> Decimal:
        return B.dCall(K.grossMargin, sales, cogs)

    @staticmethod
    def netMargin(netIncome: Decimal, sales: Decimal) -> Decimal:
        return B.dCall(K.netMargin, netIncome, sales)

    @staticmethod
    def assetGrowth(endingAssets: Decimal, beginningAssets: Decimal) -> Decimal:
        return B.dCall(K.assetGrowth, endingAssets, beginningAssets)

    @staticmethod
    def revenueGrowth(currentRevenue: Decimal, priorRevenue: Decimal) -> Decimal:
        return B.dCall(K.revenueGrowth, currentRevenue, priorRevenue)

    @staticmethod
    def compoundAnnualGrowthRate(
        endingValue: Decimal, beginningValue: Decimal, periods: int
    ) -> Decimal:
        return B.dCall(K.compoundAnnualGrowthRate, endingValue, beginningValue, periods)

    @staticmethod
    def realReturn(nominalReturn: Decimal, inflation: Decimal) -> Decimal:
        return B.dCall(K.realReturn, nominalReturn, inflation)

    @staticmethod
    def fisherNominalRate(realRate: Decimal, inflation: Decimal) -> Decimal:
        return B.dCall(K.fisherNominalRate, realRate, inflation)

    @staticmethod
    def breakEvenQuantity(fixedCost: Decimal, price: Decimal, variableCost: Decimal) -> Decimal:
        return B.dCall(K.breakEvenQuantity, fixedCost, price, variableCost)

    @staticmethod
    def contributionMargin(price: Decimal, variableCost: Decimal) -> Decimal:
        return B.dCall(K.contributionMargin, price, variableCost)

    @staticmethod
    def accountingBreakEvenQuantity(
        fixedCost: Decimal,
        price: Decimal,
        variableCost: Decimal,
        depreciationPerUnit: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.accountingBreakEvenQuantity, fixedCost, price, variableCost, depreciationPerUnit
        )

    @staticmethod
    def marketValueAdded(marketValueEquity: Decimal, bookEquity: Decimal) -> Decimal:
        return B.dCall(K.marketValueAdded, marketValueEquity, bookEquity)

    @staticmethod
    def economicValueAdded(nopat: Decimal, capitalCharge: Decimal) -> Decimal:
        return B.dCall(K.economicValueAdded, nopat, capitalCharge)

    @staticmethod
    def capitalCharge(wacc: Decimal, investedCapital: Decimal) -> Decimal:
        return B.dCall(K.capitalCharge, wacc, investedCapital)

    @staticmethod
    def retentionRatioFromDividends(netIncome: Decimal, dividends: Decimal) -> Decimal:
        return B.dCall(K.retentionRatioFromDividends, netIncome, dividends)

    @staticmethod
    def dividendPayout(dividends: Decimal, netIncome: Decimal) -> Decimal:
        return B.dCall(K.dividendPayout, dividends, netIncome)

    @staticmethod
    def internalGrowthRate(roa: Decimal, retentionRatio: Decimal) -> Decimal:
        return B.dCall(K.internalGrowthRate, roa, retentionRatio)

    @staticmethod
    def sustainableGrowthRate(roe: Decimal, retentionRatio: Decimal) -> Decimal:
        return B.dCall(K.sustainableGrowthRate, roe, retentionRatio)

    @staticmethod
    def priceToSales(marketCap: Decimal, sales: Decimal) -> Decimal:
        return B.dCall(K.priceToSales, marketCap, sales)

    @staticmethod
    def evToEbitda(enterpriseValue: Decimal, ebitda: Decimal) -> Decimal:
        return B.dCall(K.evToEbitda, enterpriseValue, ebitda)

    @staticmethod
    def tobinsQ(marketValueAssets: Decimal, replacementCost: Decimal) -> Decimal:
        return B.dCall(K.tobinsQ, marketValueAssets, replacementCost)

    @staticmethod
    def jensenAlpha(
        actualReturn: Decimal,
        riskFree: Decimal,
        beta: Decimal,
        marketReturn: Decimal,
    ) -> Decimal:
        return B.dCall(K.jensenAlpha, actualReturn, riskFree, beta, marketReturn)

    @staticmethod
    def freeCashFlow(ocf: Decimal, capitalSpending: Decimal, changeNwc: Decimal) -> Decimal:
        return B.dCall(K.freeCashFlow, ocf, capitalSpending, changeNwc)

    @staticmethod
    def enterpriseValueFromFcff(
        wacc: Decimal, fcffFlows: Sequence[Decimal], terminalValue: Decimal
    ) -> Decimal:
        return B.d(
            K.enterpriseValueFromFcff(float(wacc), B.fSeq(fcffFlows), float(terminalValue))
        )

    @staticmethod
    def equityValueFromFcfe(costOfEquity: Decimal, fcfeFlows: Sequence[Decimal]) -> Decimal:
        return B.d(K.equityValueFromFcfe(float(costOfEquity), B.fSeq(fcfeFlows)))

    @staticmethod
    def gordonTerminalValue(
        fcffNextPeriod: Decimal, wacc: Decimal, perpetualGrowth: Decimal
    ) -> Decimal:
        return B.dCall(K.gordonTerminalValue, fcffNextPeriod, wacc, perpetualGrowth)

    @staticmethod
    def multiFactorExpectedReturn(
        riskFree: Decimal,
        factorBetas: Sequence[Decimal],
        factorRiskPremiums: Sequence[Decimal],
    ) -> Decimal:
        try:
            return B.d(
                K.multiFactorExpectedReturn(
                    float(riskFree), B.fSeq(factorBetas), B.fSeq(factorRiskPremiums)
                )
            )
        except ValueError as ex:
            raise FormulaErrors.factorArraysLengthMismatch() from ex

    @staticmethod
    def residualIncomeTerminalValue(
        residualIncomeNextPeriod: Decimal,
        requiredReturn: Decimal,
        longTermGrowth: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.residualIncomeTerminalValue,
            residualIncomeNextPeriod,
            requiredReturn,
            longTermGrowth,
        )

    @staticmethod
    def equityValueResidualIncomeWithTerminal(
        beginningBookValue: Decimal,
        requiredReturn: Decimal,
        residualIncomes: Sequence[Decimal],
        terminalValue: Decimal,
        terminalPeriod: int,
    ) -> Decimal:
        return B.d(
            K.equityValueResidualIncomeWithTerminal(
                float(beginningBookValue),
                float(requiredReturn),
                B.fSeq(residualIncomes),
                float(terminalValue),
                terminalPeriod,
            )
        )

    @staticmethod
    def netOperatingIncome(revenue: Decimal, operatingExpenses: Decimal) -> Decimal:
        return B.dCall(K.netOperatingIncome, revenue, operatingExpenses)

    @staticmethod
    def capitalizationRate(noi: Decimal, propertyValue: Decimal) -> Decimal:
        return B.dCall(K.capitalizationRate, noi, propertyValue)

    @staticmethod
    def propertyValueFromCapRate(noi: Decimal, capRate: Decimal) -> Decimal:
        return B.dCall(K.propertyValueFromCapRate, noi, capRate)

    @staticmethod
    def hedgeFundNetReturn(
        grossReturn: Decimal, managementFeeRate: Decimal, incentiveFeeRate: Decimal
    ) -> Decimal:
        return B.dCall(K.hedgeFundNetReturn, grossReturn, managementFeeRate, incentiveFeeRate)

    @staticmethod
    def distributedToPaidIn(
        cumulativeDistributions: Decimal, paidInCapital: Decimal
    ) -> Decimal:
        return B.dCall(K.distributedToPaidIn, cumulativeDistributions, paidInCapital)

    @staticmethod
    def residualValueToPaidIn(nav: Decimal, paidInCapital: Decimal) -> Decimal:
        return B.dCall(K.residualValueToPaidIn, nav, paidInCapital)

    @staticmethod
    def totalValueToPaidIn(dpi: Decimal, rvpi: Decimal) -> Decimal:
        return B.dCall(K.totalValueToPaidIn, dpi, rvpi)

    @staticmethod
    def commodityRollYield(spotPrice: Decimal, futuresPrice: Decimal) -> Decimal:
        return B.dCall(K.commodityRollYield, spotPrice, futuresPrice)
