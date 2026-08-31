"""FinancialRatioFormulas — #11–30 via ``native.ratios``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import ratios as K


class FinancialRatioFormulas:
    @staticmethod
    def currentRatio(currentAssets: Decimal, currentLiabilities: Decimal) -> Decimal:
        return B.dCall(K.currentRatio, currentAssets, currentLiabilities)

    @staticmethod
    def quickRatio(
        currentAssets: Decimal, inventory: Decimal, currentLiabilities: Decimal
    ) -> Decimal:
        return B.dCall(K.quickRatio, currentAssets, inventory, currentLiabilities)

    @staticmethod
    def cashRatio(cash: Decimal, currentLiabilities: Decimal) -> Decimal:
        return B.dCall(K.cashRatio, cash, currentLiabilities)

    @staticmethod
    def inventoryTurnover(cogs: Decimal, inventory: Decimal) -> Decimal:
        return B.dCall(K.inventoryTurnover, cogs, inventory)

    @staticmethod
    def daysInventory(inventoryTurnover: Decimal) -> Decimal:
        return B.dCall(K.daysInventory, inventoryTurnover)

    @staticmethod
    def receivableTurnover(sales: Decimal, accountsReceivable: Decimal) -> Decimal:
        return B.dCall(K.receivableTurnover, sales, accountsReceivable)

    @staticmethod
    def daysSalesOutstanding(receivableTurnover: Decimal) -> Decimal:
        return B.dCall(K.daysSalesOutstanding, receivableTurnover)

    @staticmethod
    def payableTurnover(cogs: Decimal, accountsPayable: Decimal) -> Decimal:
        return B.dCall(K.payableTurnover, cogs, accountsPayable)

    @staticmethod
    def daysPayableOutstanding(payableTurnover: Decimal) -> Decimal:
        return B.dCall(K.daysPayableOutstanding, payableTurnover)

    @staticmethod
    def totalAssetTurnover(sales: Decimal, totalAssets: Decimal) -> Decimal:
        return B.dCall(K.totalAssetTurnover, sales, totalAssets)

    @staticmethod
    def fixedAssetTurnover(sales: Decimal, netFixedAssets: Decimal) -> Decimal:
        return B.dCall(K.fixedAssetTurnover, sales, netFixedAssets)

    @staticmethod
    def profitMargin(netIncome: Decimal, sales: Decimal) -> Decimal:
        return B.dCall(K.profitMargin, netIncome, sales)

    @staticmethod
    def operatingMargin(ebit: Decimal, sales: Decimal) -> Decimal:
        return B.dCall(K.operatingMargin, ebit, sales)

    @staticmethod
    def returnOnAssets(netIncome: Decimal, totalAssets: Decimal) -> Decimal:
        return B.dCall(K.returnOnAssets, netIncome, totalAssets)

    @staticmethod
    def returnOnEquity(netIncome: Decimal, equity: Decimal) -> Decimal:
        return B.dCall(K.returnOnEquity, netIncome, equity)

    @staticmethod
    def earningsPerShare(netIncome: Decimal, sharesOutstanding: Decimal) -> Decimal:
        return B.dCall(K.earningsPerShare, netIncome, sharesOutstanding)

    @staticmethod
    def priceEarningsRatio(price: Decimal, eps: Decimal) -> Decimal:
        return B.dCall(K.priceEarningsRatio, price, eps)

    @staticmethod
    def marketToBook(marketValueEquity: Decimal, bookEquity: Decimal) -> Decimal:
        return B.dCall(K.marketToBook, marketValueEquity, bookEquity)

    @staticmethod
    def equityMultiplier(assets: Decimal, equity: Decimal) -> Decimal:
        return B.dCall(K.equityMultiplier, assets, equity)

    @staticmethod
    def returnOnEquityDuPont(
        profitMargin: Decimal, assetTurnover: Decimal, equityMultiplier: Decimal
    ) -> Decimal:
        return B.dCall(K.returnOnEquityDuPont, profitMargin, assetTurnover, equityMultiplier)
