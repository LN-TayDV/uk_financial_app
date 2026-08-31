"""Additional corporate finance kernels — numpy (#117–150, #160–164, #385–393)."""
from __future__ import annotations

from typing import Sequence

import numpy as np

from func.dom.formula.native.capital import capmExpectedReturn
from func.dom.formula.native.stock import (
    dividendPayoutRatio,
    residualIncomeEquityValue,
    sustainableGrowth,
)
from func.dom.formula.native.valuation import enterpriseValueFromFcff


def enterpriseValue(equity: float, debt: float, cash: float) -> float:
    return float(equity + debt - cash)


def ebitda(ebit: float, depreciation: float, amortization: float) -> float:
    return float(ebit + depreciation + amortization)


def nopat(ebit: float, taxRate: float) -> float:
    return float(ebit * (1.0 - taxRate))


def freeCashFlowToFirm(
    ebit: float, taxRate: float, depreciation: float, changeNwc: float, capex: float
) -> float:
    return float(nopat(ebit, taxRate) + depreciation - changeNwc - capex)


def freeCashFlowToEquity(
    fcff: float, interest: float, taxRate: float, netBorrowing: float
) -> float:
    return float(fcff - interest * (1.0 - taxRate) + netBorrowing)


def economicProfit(nopatValue: float, capital: float, wacc: float) -> float:
    return float(nopatValue - capital * wacc)


def bookValuePerShare(equity: float, shares: float) -> float:
    return float(equity / shares)


def marketCap(price: float, shares: float) -> float:
    return float(price * shares)


def pegRatio(peRatio: float, growth: float) -> float:
    return float(peRatio / growth)


def debtRatio(debt: float, assets: float) -> float:
    return float(debt / assets)


def debtToEquity(debt: float, equity: float) -> float:
    return float(debt / equity)


def timesInterestEarned(ebit: float, interest: float) -> float:
    return float(ebit / interest)


def cashCoverage(ebit: float, depreciation: float, interest: float) -> float:
    return float((ebit + depreciation) / interest)


def grossMargin(sales: float, cogs: float) -> float:
    return float((sales - cogs) / sales)


def netMargin(netIncome: float, sales: float) -> float:
    return float(netIncome / sales)


def assetGrowth(endingAssets: float, beginningAssets: float) -> float:
    return float((endingAssets - beginningAssets) / beginningAssets)


def revenueGrowth(currentRevenue: float, priorRevenue: float) -> float:
    return float((currentRevenue - priorRevenue) / priorRevenue)


def compoundAnnualGrowthRate(
    endingValue: float, beginningValue: float, periods: int
) -> float:
    return float((endingValue / beginningValue) ** (1.0 / periods) - 1.0)


def realReturn(nominalReturn: float, inflation: float) -> float:
    return float((1.0 + nominalReturn) / (1.0 + inflation) - 1.0)


def fisherNominalRate(realRate: float, inflation: float) -> float:
    return float((1.0 + realRate) * (1.0 + inflation) - 1.0)


def breakEvenQuantity(fixedCost: float, price: float, variableCost: float) -> float:
    return float(fixedCost / (price - variableCost))


def contributionMargin(price: float, variableCost: float) -> float:
    return float(price - variableCost)


def accountingBreakEvenQuantity(
    fixedCost: float, price: float, variableCost: float, depreciationPerUnit: float
) -> float:
    return float(fixedCost / (price - variableCost - depreciationPerUnit))


def marketValueAdded(marketValueEquity: float, bookEquity: float) -> float:
    return float(marketValueEquity - bookEquity)


def economicValueAdded(nopatValue: float, capitalChargeValue: float) -> float:
    return float(nopatValue - capitalChargeValue)


def capitalCharge(wacc: float, investedCapital: float) -> float:
    return float(wacc * investedCapital)


def retentionRatioFromDividends(netIncome: float, dividends: float) -> float:
    return float((netIncome - dividends) / netIncome)


def dividendPayout(dividends: float, netIncome: float) -> float:
    return dividendPayoutRatio(dividends, netIncome)


def internalGrowthRate(roa: float, retentionRatio: float) -> float:
    product = roa * retentionRatio
    return float(product / (1.0 - product))


def sustainableGrowthRate(roe: float, retentionRatio: float) -> float:
    return sustainableGrowth(roe, retentionRatio)


def priceToSales(marketCapValue: float, sales: float) -> float:
    return float(marketCapValue / sales)


def evToEbitda(enterpriseValueValue: float, ebitdaValue: float) -> float:
    return float(enterpriseValueValue / ebitdaValue)


def tobinsQ(marketValueAssets: float, replacementCost: float) -> float:
    return float(marketValueAssets / replacementCost)


def jensenAlpha(
    actualReturn: float, riskFree: float, beta: float, marketReturn: float
) -> float:
    return float(actualReturn - capmExpectedReturn(riskFree, beta, marketReturn))


def freeCashFlow(ocf: float, capitalSpending: float, changeNwc: float) -> float:
    return float(ocf - capitalSpending - changeNwc)


def equityValueFromFcfe(costOfEquity: float, fcfeFlows: Sequence[float]) -> float:
    flows = np.asarray(list(fcfeFlows), dtype=np.float64)
    if flows.size == 0:
        return 0.0
    t = np.arange(1, flows.size + 1, dtype=np.float64)
    return float(np.sum(flows / np.power(1.0 + costOfEquity, t)))


def gordonTerminalValue(
    fcffNextPeriod: float, wacc: float, perpetualGrowth: float
) -> float:
    return float(fcffNextPeriod / (wacc - perpetualGrowth))


def multiFactorExpectedReturn(
    riskFree: float, factorBetas: Sequence[float], factorRiskPremiums: Sequence[float]
) -> float:
    b = np.asarray(factorBetas, dtype=np.float64)
    p = np.asarray(factorRiskPremiums, dtype=np.float64)
    if b.shape != p.shape:
        raise ValueError("factor arrays length mismatch")
    return float(riskFree + float(b @ p))


def residualIncomeTerminalValue(
    residualIncomeNextPeriod: float, requiredReturn: float, longTermGrowth: float
) -> float:
    return float(residualIncomeNextPeriod / (requiredReturn - longTermGrowth))


def equityValueResidualIncomeWithTerminal(
    beginningBookValue: float,
    requiredReturn: float,
    residualIncomes: Sequence[float],
    terminalValue: float,
    terminalPeriod: int,
) -> float:
    base = residualIncomeEquityValue(beginningBookValue, requiredReturn, residualIncomes)
    pvTerminal = terminalValue / np.power(1.0 + requiredReturn, terminalPeriod)
    return float(base + pvTerminal)


def netOperatingIncome(revenue: float, operatingExpenses: float) -> float:
    return float(revenue - operatingExpenses)


def capitalizationRate(noi: float, propertyValue: float) -> float:
    return float(noi / propertyValue)


def propertyValueFromCapRate(noi: float, capRate: float) -> float:
    return float(noi / capRate)


def hedgeFundNetReturn(
    grossReturn: float, managementFeeRate: float, incentiveFeeRate: float
) -> float:
    afterMgmt = grossReturn - managementFeeRate
    incentive = max(0.0, afterMgmt * incentiveFeeRate)
    return float(afterMgmt - incentive)


def distributedToPaidIn(cumulativeDistributions: float, paidInCapital: float) -> float:
    return float(cumulativeDistributions / paidInCapital)


def residualValueToPaidIn(nav: float, paidInCapital: float) -> float:
    return float(nav / paidInCapital)


def totalValueToPaidIn(dpi: float, rvpi: float) -> float:
    return float(dpi + rvpi)


def commodityRollYield(spotPrice: float, futuresPrice: float) -> float:
    return float((spotPrice - futuresPrice) / spotPrice)
