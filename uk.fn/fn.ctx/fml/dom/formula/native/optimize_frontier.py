"""Mean-variance frontier helpers — scipy.optimize (#431–438 path)."""
from __future__ import annotations

from typing import Sequence

import numpy as np
from scipy.optimize import minimize


def minVarianceWeights(
    covariance: Sequence[Sequence[float]],
    *,
    longOnly: bool = False,
) -> list[float]:
    """Global minimum-variance portfolio (sum w = 1)."""
    sigma = np.asarray(covariance, dtype=np.float64)
    n = sigma.shape[0]
    if sigma.ndim != 2 or sigma.shape[0] != sigma.shape[1] or n < 1:
        raise ValueError("covariance must be square")

    def objective(w: np.ndarray) -> float:
        return float(w @ sigma @ w)

    cons = [{"type": "eq", "fun": lambda w: np.sum(w) - 1.0}]
    bounds = [(0.0, 1.0)] * n if longOnly else None
    w0 = np.full(n, 1.0 / n)
    res = minimize(objective, w0, method="SLSQP", bounds=bounds, constraints=cons)
    if not res.success:
        raise ValueError(f"minVarianceWeights failed: {res.message}")
    return res.x.astype(float).tolist()


def targetReturnWeights(
    targetReturn: float,
    expectedReturns: Sequence[float],
    covariance: Sequence[Sequence[float]],
    *,
    longOnly: bool = False,
) -> list[float]:
    """Min variance subject to target expected return + sum w = 1."""
    mu = np.asarray(expectedReturns, dtype=np.float64)
    sigma = np.asarray(covariance, dtype=np.float64)
    n = mu.size
    if sigma.shape != (n, n):
        raise ValueError("expectedReturns / covariance size mismatch")

    def objective(w: np.ndarray) -> float:
        return float(w @ sigma @ w)

    cons = [
        {"type": "eq", "fun": lambda w: np.sum(w) - 1.0},
        {"type": "eq", "fun": lambda w: float(w @ mu) - targetReturn},
    ]
    bounds = [(0.0, 1.0)] * n if longOnly else None
    w0 = np.full(n, 1.0 / n)
    res = minimize(objective, w0, method="SLSQP", bounds=bounds, constraints=cons)
    if not res.success:
        raise ValueError(f"targetReturnWeights failed: {res.message}")
    return res.x.astype(float).tolist()
