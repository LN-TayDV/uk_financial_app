"""Transcendental float kernels — numpy (FinanceMath Decimal façade)."""
from __future__ import annotations

from typing import Sequence

import numpy as np


def pow(base: float, exponent: float) -> float:
    if base <= 0:
        raise ValueError("pow requires positive base")
    result = float(np.exp(float(exponent) * np.log(float(base))))
    if np.isnan(result) or np.isinf(result):
        raise ValueError("invalid power")
    return result


def sqrt(value: float) -> float:
    if value < 0:
        raise ValueError("sqrt of negative")
    return float(np.sqrt(value))


def cbrt(value: float) -> float:
    return float(np.cbrt(value))


def ln(value: float) -> float:
    if value <= 0:
        raise ValueError("ln requires positive")
    return float(np.log(value))


def exp(value: float) -> float:
    return float(np.exp(value))


def sum(values: Sequence[float]) -> float:
    if len(values) == 0:
        return 0.0
    return float(np.sum(np.asarray(list(values), dtype=np.float64)))
