"""Distribution kernels — scipy.stats (norm CDF/PDF/PPF for BS / VaR)."""
from __future__ import annotations

import numpy as np
from scipy import stats


def normCdf(x: float | np.ndarray) -> float | np.ndarray:
    arr = np.asarray(x, dtype=np.float64)
    out = stats.norm.cdf(arr)
    if arr.ndim == 0:
        return float(out)
    return out


def normPdf(x: float | np.ndarray) -> float | np.ndarray:
    arr = np.asarray(x, dtype=np.float64)
    out = stats.norm.pdf(arr)
    if arr.ndim == 0:
        return float(out)
    return out


def normPpf(p: float | np.ndarray) -> float | np.ndarray:
    """Inverse CDF — z-score from confidence level (VaR)."""
    arr = np.asarray(p, dtype=np.float64)
    out = stats.norm.ppf(arr)
    if arr.ndim == 0:
        return float(out)
    return out
