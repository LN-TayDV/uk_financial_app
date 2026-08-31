"""Cash-flow kernels — numpy-financial + numpy (NPV / IRR / MIRR / batch)."""
from __future__ import annotations

from typing import Sequence

import numpy as np
import numpy_financial as npf


def npv(rate: float, cashFlows: Sequence[float]) -> float:
    """Discount CF_t / (1+r)^t for t=0..n-1 (textbook / numpy-financial)."""
    cf = np.asarray(cashFlows, dtype=np.float64)
    if cf.size == 0:
        return 0.0
    return float(npf.npv(rate, cf))


def npvBatch(rates: Sequence[float], cashFlows: Sequence[float]) -> list[float]:
    """Vector NPV for many rates against one CF path (stress / scenario)."""
    cf = np.asarray(cashFlows, dtype=np.float64)
    r = np.asarray(rates, dtype=np.float64)
    if cf.size == 0:
        return [0.0] * int(r.size)
    t = np.arange(cf.size, dtype=np.float64)
    disc = np.power(1.0 + r[:, None], t[None, :])
    return (cf[None, :] / disc).sum(axis=1).astype(float).tolist()


def irr(cashFlows: Sequence[float], guess: float = 0.1) -> float:
    """IRR — kernel SoT is ``native.budgeting.irr`` (#63)."""
    from func.dom.formula.native.budgeting import irr as irrKernel

    return irrKernel(cashFlows, guess)


def mirr(
    cashFlows: Sequence[float],
    financeRate: float,
    reinvestRate: float,
) -> float:
    """Modified IRR (numpy-financial)."""
    cf = np.asarray(cashFlows, dtype=np.float64)
    if cf.size < 2:
        raise ValueError("MIRR requires at least two cash flows")
    r = float(npf.mirr(cf, financeRate, reinvestRate))
    if not np.isfinite(r):
        raise ValueError("MIRR not found")
    return r
