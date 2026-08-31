"""Stats kernels — scipy / numpy (cov, OLS)."""
from __future__ import annotations

from typing import NamedTuple, Sequence

import numpy as np
from scipy import stats


class LinregressResult(NamedTuple):
    slope: float
    intercept: float
    rvalue: float
    pvalue: float
    stderr: float


def covarianceMatrix(
    returns: Sequence[Sequence[float]],
    sample: bool = True,
) -> list[list[float]]:
    """Row = observation, col = asset."""
    x = np.asarray(returns, dtype=np.float64)
    if x.ndim != 2 or x.shape[0] < 2:
        raise ValueError("covarianceMatrix requires >=2 observations")
    cov = np.cov(x, rowvar=False, ddof=1 if sample else 0)
    if cov.ndim == 0:
        return [[float(cov)]]
    return cov.astype(float).tolist()


def linregress(x: Sequence[float], y: Sequence[float]) -> LinregressResult:
    """OLS — CAPM beta / factor loadings (#81, factor models)."""
    xa = np.asarray(x, dtype=np.float64)
    ya = np.asarray(y, dtype=np.float64)
    if xa.size != ya.size or xa.size < 2:
        raise ValueError("linregress requires equal length >= 2")
    r = stats.linregress(xa, ya)
    return LinregressResult(
        slope=float(r.slope),
        intercept=float(r.intercept),
        rvalue=float(r.rvalue),
        pvalue=float(r.pvalue),
        stderr=float(r.stderr),
    )
