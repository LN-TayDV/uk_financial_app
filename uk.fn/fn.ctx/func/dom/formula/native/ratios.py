"""Financial ratios — float kernels (#11–30)."""
from __future__ import annotations

DAYS = 365.0


def currentRatio(currentAssets: float, currentLiabilities: float) -> float:
    return float(currentAssets / currentLiabilities)


def quickRatio(currentAssets: float, inventory: float, currentLiabilities: float) -> float:
    return float((currentAssets - inventory) / currentLiabilities)


def cashRatio(cash: float, currentLiabilities: float) -> float:
    return float(cash / currentLiabilities)


def inventoryTurnover(cogs: float, inventory: float) -> float:
    return float(cogs / inventory)


def daysInventory(inventoryTurnoverValue: float) -> float:
    return float(DAYS / inventoryTurnoverValue)


def receivableTurnover(sales: float, accountsReceivable: float) -> float:
    return float(sales / accountsReceivable)


def daysSalesOutstanding(receivableTurnoverValue: float) -> float:
    return float(DAYS / receivableTurnoverValue)


def payableTurnover(cogs: float, accountsPayable: float) -> float:
    return float(cogs / accountsPayable)


def daysPayableOutstanding(payableTurnoverValue: float) -> float:
    return float(DAYS / payableTurnoverValue)


def totalAssetTurnover(sales: float, totalAssets: float) -> float:
    return float(sales / totalAssets)


def fixedAssetTurnover(sales: float, netFixedAssets: float) -> float:
    return float(sales / netFixedAssets)


def profitMargin(netIncome: float, sales: float) -> float:
    return float(netIncome / sales)


def operatingMargin(ebit: float, sales: float) -> float:
    return float(ebit / sales)


def returnOnAssets(netIncome: float, totalAssets: float) -> float:
    return float(netIncome / totalAssets)


def returnOnEquity(netIncome: float, equity: float) -> float:
    return float(netIncome / equity)


def earningsPerShare(netIncome: float, sharesOutstanding: float) -> float:
    return float(netIncome / sharesOutstanding)


def priceEarningsRatio(price: float, eps: float) -> float:
    return float(price / eps)


def marketToBook(marketValueEquity: float, bookEquity: float) -> float:
    return float(marketValueEquity / bookEquity)


def equityMultiplier(assets: float, equity: float) -> float:
    return float(assets / equity)


def returnOnEquityDuPont(
    profitMarginValue: float, assetTurnover: float, equityMultiplierValue: float
) -> float:
    return float(profitMarginValue * assetTurnover * equityMultiplierValue)
