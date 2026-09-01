"""Statistical diagnostic kernels — float kernels for formulas #511-519 (STATISTICAL_DIAGNOSTICS).

Additive extension of the Formula Registry (Architecture Contract point 2: diagnostics are a
category in the Formula Registry, not a separate registry). Same "float kernel + Decimal facade"
convention as every other module under native/ (see native/ratios.py).
"""
from __future__ import annotations

from typing import Sequence

import numpy as np
from scipy import stats


def rSquared(rss: float, tss: float) -> float:
    if tss <= 0:
        raise ValueError("Tổng bình phương toàn phần (TSS) phải lớn hơn 0.")
    return float(1.0 - rss / tss)


def adjustedRSquared(rSquaredValue: float, n: float, k: float) -> float:
    nn, kk = int(n), int(k)
    if nn <= kk:
        raise ValueError("Số quan sát (n) phải lớn hơn số tham số (k).")
    return float(1.0 - (1.0 - rSquaredValue) * (nn - 1) / (nn - kk))


def tStatistic(coefficient: float, standardError: float, hypothesizedValue: float = 0.0) -> float:
    if standardError == 0:
        raise ValueError("Sai số chuẩn (standardError) không được bằng 0.")
    return float((coefficient - hypothesizedValue) / standardError)


def fStatistic(rSquaredValue: float, n: float, k: float) -> float:
    nn, kk = int(n), int(k)
    dof = nn - kk - 1
    if kk <= 0 or dof <= 0:
        raise ValueError("Số biến độc lập (k) và bậc tự do (n-k-1) phải lớn hơn 0.")
    if rSquaredValue >= 1.0:
        raise ValueError("R2 phải nhỏ hơn 1 để tính F-statistic.")
    return float((rSquaredValue / kk) / ((1.0 - rSquaredValue) / dof))


def durbinWatson(residuals: Sequence[float]) -> float:
    e = np.asarray(residuals, dtype=np.float64)
    if e.shape[0] < 2:
        raise ValueError("Durbin-Watson yêu cầu ít nhất 2 phần dư.")
    ss = float(np.sum(e**2))
    if ss == 0:
        raise ValueError("Tổng bình phương phần dư bằng 0.")
    return float(np.sum(np.diff(e) ** 2) / ss)


def jarqueBera(residuals: Sequence[float]) -> float:
    e = np.asarray(residuals, dtype=np.float64)
    n = e.shape[0]
    if n < 3:
        raise ValueError("Jarque-Bera yêu cầu ít nhất 3 phần dư.")
    std = float(np.std(e, ddof=0))
    if std == 0:
        raise ValueError("Độ lệch chuẩn phần dư bằng 0.")
    z = (e - np.mean(e)) / std
    skew = float(np.mean(z**3))
    kurt = float(np.mean(z**4))
    return float((n / 6.0) * (skew**2 + ((kurt - 3.0) ** 2) / 4.0))


def akaikeInformationCriterion(rss: float, n: float, k: float) -> float:
    nn, kk = int(n), int(k)
    if rss <= 0 or nn <= 0:
        raise ValueError("RSS và n phải lớn hơn 0.")
    return float(nn * np.log(rss / nn) + 2 * kk)


def bayesianInformationCriterion(rss: float, n: float, k: float) -> float:
    nn, kk = int(n), int(k)
    if rss <= 0 or nn <= 0:
        raise ValueError("RSS và n phải lớn hơn 0.")
    return float(nn * np.log(rss / nn) + kk * np.log(nn))


def augmentedDickeyFullerStatistic(series: Sequence[float], lags: float | None = None) -> float:
    from func.dom.econometrics.engines.adf_engine import estimateAdf

    lag_arg = None if lags is None else int(lags)
    result = estimateAdf(list(series), lags=lag_arg)
    return float(result.statistic)
