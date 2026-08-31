"""Capital budgeting auxiliaries — numpy (#62–70)."""
from __future__ import annotations

from typing import Sequence

import numpy as np
import numpy_financial as npf

from func.dom.formula.native.cashflow import mirr as mirrStd
from func.dom.formula.native.cashflow import npv as npvKernel


def profitabilityIndex(rate: float, cashFlows: Sequence[float]) -> float:
    """#65 PI = PV(inflows) / |CF0|"""
    cf = np.asarray(cashFlows, dtype=np.float64)
    if cf.size < 1:
        raise ValueError("cashFlows required")
    initial = abs(float(cf[0]))
    t = np.arange(1, cf.size, dtype=np.float64)
    inflows = cf[1:]
    pos = np.where(inflows > 0, inflows, 0.0)
    pvIn = float(np.sum(pos / np.power(1.0 + rate, t)))
    return float(pvIn / initial)


def paybackPeriod(cashFlows: Sequence[float]) -> float:
    """#66 cumulative payback (fractional)."""
    cf = np.asarray(cashFlows, dtype=np.float64)
    cum = 0.0
    for t, x in enumerate(cf):
        prev = cum
        cum += float(x)
        if cum >= 0:
            if t == 0:
                return 0.0
            return float(t + (-prev) / float(x))
    return float(cf.size)


def discountedPaybackPeriod(rate: float, cashFlows: Sequence[float]) -> float:
    """#67"""
    cf = np.asarray(cashFlows, dtype=np.float64)
    cum = 0.0
    for t, x in enumerate(cf):
        dcf = float(x) / (1.0 + rate) ** t
        prev = cum
        cum += dcf
        if cum >= 0:
            if t == 0:
                return 0.0
            return float(t + (-prev) / dcf)
    return float(cf.size)


def incrementalCashFlow(
    withProject: Sequence[float], withoutProject: Sequence[float]
) -> list[float]:
    """#68 vector ΔCF = CF_with − CF_without."""
    a = np.asarray(withProject, dtype=np.float64)
    b = np.asarray(withoutProject, dtype=np.float64)
    if a.shape != b.shape:
        raise ValueError("array length mismatch")
    return (a - b).astype(float).tolist()


def incrementalCashFlowTotal(
    withProject: Sequence[float], withoutProject: Sequence[float]
) -> float:
    """#68 evaluate scalar = Σ ΔCF."""
    return float(np.sum(incrementalCashFlow(withProject, withoutProject)))


def equivalentAnnualCost(npvValue: float, rate: float, periods: int) -> float:
    """#69–70 EAC = NPV / PVIFA"""
    if abs(rate) < 1e-15:
        pvifa = float(periods)
    else:
        pvifa = (1.0 - 1.0 / (1.0 + rate) ** periods) / rate
    return float(npvValue / pvifa)


def npv(rate: float, cashFlows: Sequence[float]) -> float:
    """#62"""
    return npvKernel(rate, cashFlows)


def irr(cashFlows: Sequence[float], guess: float = 0.1) -> float:
    """#63 IRR via numpy-financial; Newton / polynomial fallback if nan."""
    cf = np.asarray(cashFlows, dtype=np.float64)
    if cf.size < 2:
        raise ValueError("IRR requires at least two cash flows")
    try:
        r = float(npf.irr(cf))
        if np.isfinite(r):
            return r
    except Exception:
        pass
    r = float(guess)
    for _ in range(64):
        t = np.arange(cf.size, dtype=np.float64)
        denom = np.power(1.0 + r, t)
        f = float(np.sum(cf / denom))
        df = float(np.sum(-t * cf / np.power(1.0 + r, t + 1.0)))
        if abs(df) < 1e-14:
            break
        rNext = r - f / df
        if abs(rNext - r) < 1e-12:
            return float(rNext)
        r = rNext
    coeffs = cf[::-1]
    roots = np.roots(coeffs)
    realPos = [float(z.real) for z in roots if abs(z.imag) < 1e-9 and z.real > 0]
    if not realPos:
        raise ValueError("IRR not found")
    return float(1.0 / realPos[0] - 1.0)


def mirr(
    cashFlows: Sequence[float],
    financeRate: float,
    reinvestRate: float,
    periods: int,
) -> float:
    """#64 MIRR; horizon may differ from len(CF)-1 (legacy evaluate path)."""
    flows = list(cashFlows)
    n = len(flows)
    p = int(periods)
    if n >= 2 and p == n - 1:
        return float(mirrStd(flows, financeRate, reinvestRate))
    return mirrWithHorizon(flows, financeRate, reinvestRate, p)


def mirrWithHorizon(
    cashFlows: Sequence[float],
    financeRate: float,
    reinvestRate: float,
    periods: int,
) -> float:
    """MIRR when ``periods`` may differ from len(CF)-1 (legacy evaluate path)."""
    cf = np.asarray(list(cashFlows), dtype=np.float64)
    pvNegative = 0.0
    fvPositive = 0.0
    for t, x in enumerate(cf):
        if x < 0:
            pvNegative += float(x) / (1.0 + financeRate) ** t
        else:
            fvPositive += float(x) * (1.0 + reinvestRate) ** (periods - t)
    ratio = fvPositive / (-pvNegative)
    return float(ratio ** (1.0 / periods) - 1.0)
