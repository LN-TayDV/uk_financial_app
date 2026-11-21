"""Stock valuation kernels — numpy (Gordon / DDM helpers)."""
from __future__ import annotations

from typing import Sequence

import numpy as np


def gordonGrowthPrice(dividend1: float, requiredReturn: float, growth: float) -> float:
    if requiredReturn <= growth:
        raise ValueError("rate must exceed growth")
    return float(dividend1 / (requiredReturn - growth))


def nextDividend(dividend0: float, growth: float) -> float:
    return float(dividend0 * (1.0 + growth))


def dividendYield(dividend1: float, price0: float) -> float:
    return float(dividend1 / price0)


def capitalGainYield(growth: float) -> float:
    return float(growth)


def totalReturn(dividendYieldValue: float, capitalGainYieldValue: float) -> float:
    return float(dividendYieldValue + capitalGainYieldValue)


def requiredReturnFromDdm(dividend1: float, price0: float, growth: float) -> float:
    return float(dividend1 / price0 + growth)


def sustainableGrowth(roe: float, retentionRatio: float) -> float:
    return float(roe * retentionRatio)


def retentionRatio(dividendPayoutRatio: float) -> float:
    return float(1.0 - dividendPayoutRatio)


def dividendPayoutRatio(dividends: float, netIncome: float) -> float:
    return float(dividends / netIncome)


def residualIncomeEquityValue(
    beginningBookValue: float,
    requiredReturn: float,
    residualIncomes: Sequence[float],
) -> float:
    """Book + PV(RI) with FCFE-style discounting."""
    ri = np.asarray(list(residualIncomes), dtype=np.float64)
    if ri.size == 0:
        return float(beginningBookValue)
    t = np.arange(1, ri.size + 1, dtype=np.float64)
    pv = float(np.sum(ri / np.power(1.0 + requiredReturn, t)))
    return float(beginningBookValue + pv)
