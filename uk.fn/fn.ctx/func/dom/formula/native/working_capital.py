"""Working capital / CCC / EOQ — numpy (#97–105)."""
from __future__ import annotations

import numpy as np

from func.dom.formula.native.statements import nwc as nwcKernel


def cashConversionCycle(
    inventoryPeriod: float, receivablePeriod: float, payablePeriod: float
) -> float:
    """#97"""
    return float(inventoryPeriod + receivablePeriod - payablePeriod)


def inventoryPeriod(inventory: float, cogs: float) -> float:
    return float(inventory / cogs * 365.0)


def receivablePeriod(accountsReceivable: float, sales: float) -> float:
    return float(accountsReceivable / sales * 365.0)


def payablePeriod(accountsPayable: float, cogs: float) -> float:
    return float(accountsPayable / cogs * 365.0)


def netWorkingCapital(currentAssets: float, currentLiabilities: float) -> float:
    return nwcKernel(currentAssets, currentLiabilities)


def workingCapitalTurnover(sales: float, nwcValue: float) -> float:
    return float(sales / nwcValue)


def economicOrderQuantity(demand: float, orderCost: float, holdingCost: float) -> float:
    return float(np.sqrt(2.0 * demand * orderCost / holdingCost))


def reorderPoint(demand: float, leadTime: float) -> float:
    return float(demand * leadTime)


def baumolOptimalCashTransfer(
    fixedTransferCost: float, totalCashNeed: float, opportunityCost: float
) -> float:
    return float(np.sqrt(2.0 * fixedTransferCost * totalCashNeed / opportunityCost))
