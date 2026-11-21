"""Small-dimension linear algebra — numpy.linalg (Decimal façade: LinearAlgebra)."""
from __future__ import annotations

from typing import Sequence

import numpy as np


def multiply(matrix: Sequence[Sequence[float]], vector: Sequence[float]) -> list[float]:
    a = np.asarray(matrix, dtype=np.float64)
    v = np.asarray(vector, dtype=np.float64)
    if a.ndim != 2 or a.shape[0] != a.shape[1]:
        raise ValueError("matrix must be square")
    if v.shape[0] != a.shape[0]:
        raise ValueError("vector length mismatch")
    return (a @ v).astype(float).tolist()


def dot(a: Sequence[float], b: Sequence[float]) -> float:
    aa = np.asarray(a, dtype=np.float64)
    bb = np.asarray(b, dtype=np.float64)
    if aa.shape != bb.shape:
        raise ValueError("vector length mismatch")
    return float(np.dot(aa, bb))


def ones(n: int) -> list[float]:
    return [1.0] * n


def invert(matrix: Sequence[Sequence[float]]) -> list[list[float]]:
    a = np.asarray(matrix, dtype=np.float64)
    if a.ndim != 2 or a.shape[0] != a.shape[1]:
        raise ValueError("matrix must be square")
    try:
        inv = np.linalg.inv(a)
    except np.linalg.LinAlgError as ex:
        raise ValueError("covariance singular") from ex
    return inv.astype(float).tolist()
