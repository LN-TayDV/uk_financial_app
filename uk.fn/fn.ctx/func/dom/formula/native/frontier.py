"""Efficient frontier closed-form kernels — numpy.linalg (#431–438)."""
from __future__ import annotations

from typing import Sequence

import numpy as np


def _cov(matrix: Sequence[Sequence[float]]) -> np.ndarray:
    return np.asarray(matrix, dtype=np.float64)


def _validate(mu: Sequence[float], cov: np.ndarray) -> None:
    if len(mu) != cov.shape[0] or cov.shape[0] != cov.shape[1]:
        raise ValueError("returns covariance dimension mismatch")
    if len(mu) < 2:
        raise ValueError("efficient frontier requires two assets")


def globalMinimumVarianceWeights(covarianceMatrix: Sequence[Sequence[float]]) -> list[float]:
    cov = _cov(covarianceMatrix)
    inv = np.linalg.inv(cov)
    ones = np.ones(cov.shape[0], dtype=np.float64)
    num = inv @ ones
    den = float(ones @ num)
    return [float(x) for x in (num / den)]


def tangencyPortfolioWeights(
    expectedReturns: Sequence[float],
    covarianceMatrix: Sequence[Sequence[float]],
    riskFreeRate: float,
) -> list[float]:
    mu = np.asarray(expectedReturns, dtype=np.float64)
    cov = _cov(covarianceMatrix)
    _validate(mu, cov)
    inv = np.linalg.inv(cov)
    excess = mu - riskFreeRate
    raw = inv @ excess
    total = float(np.sum(raw))
    if abs(total) < 1e-15:
        raise ValueError("tangency weights sum to zero")
    return [float(x) for x in (raw / total)]


def efficientFrontierWeights(
    targetReturn: float,
    expectedReturns: Sequence[float],
    covarianceMatrix: Sequence[Sequence[float]],
) -> list[float]:
    mu = np.asarray(expectedReturns, dtype=np.float64)
    cov = _cov(covarianceMatrix)
    _validate(mu, cov)
    inv = np.linalg.inv(cov)
    ones = np.ones_like(mu)
    invOne = inv @ ones
    invMu = inv @ mu
    a = float(ones @ invOne)
    b = float(ones @ invMu)
    c = float(mu @ invMu)
    delta = a * c - b * b
    if abs(delta) < 1e-18:
        raise ValueError("degenerate efficient frontier")
    lambda1 = (c - b * targetReturn) / delta
    lambda2 = (a * targetReturn - b) / delta
    w = lambda1 * invOne + lambda2 * invMu
    return [float(x) for x in w]


def portfolioVariance(
    weights: Sequence[float], covarianceMatrix: Sequence[Sequence[float]]
) -> float:
    w = np.asarray(weights, dtype=np.float64)
    cov = _cov(covarianceMatrix)
    _validate(w, cov)
    return float(w @ cov @ w)


def portfolioStdDev(
    weights: Sequence[float], covarianceMatrix: Sequence[Sequence[float]]
) -> float:
    return float(np.sqrt(portfolioVariance(weights, covarianceMatrix)))


def globalMinimumVarianceReturn(
    expectedReturns: Sequence[float], covarianceMatrix: Sequence[Sequence[float]]
) -> float:
    w = np.asarray(globalMinimumVarianceWeights(covarianceMatrix), dtype=np.float64)
    mu = np.asarray(expectedReturns, dtype=np.float64)
    return float(w @ mu)


def globalMinimumVarianceStdDev(covarianceMatrix: Sequence[Sequence[float]]) -> float:
    w = globalMinimumVarianceWeights(covarianceMatrix)
    return portfolioStdDev(w, covarianceMatrix)


def efficientFrontierReturnAtStdDev(
    targetStdDev: float,
    expectedReturns: Sequence[float],
    covarianceMatrix: Sequence[Sequence[float]],
    riskFreeRate: float,
) -> float:
    tangency = tangencyPortfolioWeights(expectedReturns, covarianceMatrix, riskFreeRate)
    mu = np.asarray(expectedReturns, dtype=np.float64)
    w = np.asarray(tangency, dtype=np.float64)
    tangencyReturn = float(w @ mu)
    tangencyStd = portfolioStdDev(tangency, covarianceMatrix)
    slope = (tangencyReturn - riskFreeRate) / tangencyStd
    return float(riskFreeRate + slope * targetStdDev)
