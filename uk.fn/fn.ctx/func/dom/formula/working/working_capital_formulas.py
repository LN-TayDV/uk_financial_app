"""WorkingCapitalFormulas — #97–105 via ``native.working_capital``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import working_capital as K


class WorkingCapitalFormulas:
    def __init__(self) -> None:
        raise TypeError("WorkingCapitalFormulas is a static utility class")

    @staticmethod
    def cashConversionCycle(
        inventoryPeriod: Decimal,
        receivablePeriod: Decimal,
        payablePeriod: Decimal,
    ) -> Decimal:
        return B.dCall(K.cashConversionCycle, inventoryPeriod, receivablePeriod, payablePeriod)

    @staticmethod
    def inventoryPeriod(inventory: Decimal, cogs: Decimal) -> Decimal:
        return B.dCall(K.inventoryPeriod, inventory, cogs)

    @staticmethod
    def receivablePeriod(accountsReceivable: Decimal, sales: Decimal) -> Decimal:
        return B.dCall(K.receivablePeriod, accountsReceivable, sales)

    @staticmethod
    def payablePeriod(accountsPayable: Decimal, cogs: Decimal) -> Decimal:
        return B.dCall(K.payablePeriod, accountsPayable, cogs)

    @staticmethod
    def netWorkingCapital(currentAssets: Decimal, currentLiabilities: Decimal) -> Decimal:
        return B.dCall(K.netWorkingCapital, currentAssets, currentLiabilities)

    @staticmethod
    def workingCapitalTurnover(sales: Decimal, nwc: Decimal) -> Decimal:
        return B.dCall(K.workingCapitalTurnover, sales, nwc)

    @staticmethod
    def economicOrderQuantity(
        demand: Decimal, orderCost: Decimal, holdingCost: Decimal
    ) -> Decimal:
        return B.dCall(K.economicOrderQuantity, demand, orderCost, holdingCost)

    @staticmethod
    def reorderPoint(demand: Decimal, leadTime: Decimal) -> Decimal:
        return B.dCall(K.reorderPoint, demand, leadTime)

    @staticmethod
    def baumolOptimalCashTransfer(
        fixedTransferCost: Decimal,
        totalCashNeed: Decimal,
        opportunityCost: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.baumolOptimalCashTransfer, fixedTransferCost, totalCashNeed, opportunityCost
        )
