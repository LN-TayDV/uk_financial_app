"""Factor models — numpy (#451–455)."""
from __future__ import annotations

from typing import Sequence

import numpy as np


def famaFrenchFiveFactorReturn(
    riskFree: float,
    marketRiskPremium: float,
    smbPremium: float,
    hmlPremium: float,
    rmwPremium: float,
    cmaPremium: float,
    betaMarket: float,
    betaSize: float,
    betaValue: float,
    betaProfitability: float,
    betaInvestment: float,
) -> float:
    """#451 E[R] = Rf + Σ β_f · premium_f"""
    betas = np.asarray(
        [betaMarket, betaSize, betaValue, betaProfitability, betaInvestment],
        dtype=np.float64,
    )
    premia = np.asarray(
        [marketRiskPremium, smbPremium, hmlPremium, rmwPremium, cmaPremium],
        dtype=np.float64,
    )
    return float(riskFree + betas @ premia)


def famaFrenchSixFactorWithMomentum(
    riskFree: float,
    marketRiskPremium: float,
    smbPremium: float,
    hmlPremium: float,
    rmwPremium: float,
    cmaPremium: float,
    momentumPremium: float,
    betaMarket: float,
    betaSize: float,
    betaValue: float,
    betaProfitability: float,
    betaInvestment: float,
    betaMomentum: float,
) -> float:
    """#452 FF5 + UMD"""
    base = famaFrenchFiveFactorReturn(
        riskFree,
        marketRiskPremium,
        smbPremium,
        hmlPremium,
        rmwPremium,
        cmaPremium,
        betaMarket,
        betaSize,
        betaValue,
        betaProfitability,
        betaInvestment,
    )
    return float(base + betaMomentum * momentumPremium)


def factorContribution(beta: float, factorPremium: float) -> float:
    """#453"""
    return float(beta * factorPremium)


def activeFactorReturn(
    factorBetas: Sequence[float], factorPremiums: Sequence[float]
) -> float:
    """#454 Σ β·premium"""
    b = np.asarray(factorBetas, dtype=np.float64)
    p = np.asarray(factorPremiums, dtype=np.float64)
    if b.shape != p.shape:
        raise ValueError("array length mismatch")
    return float(b @ p)


def multiFactorExpectedReturn(
    riskFree: float,
    factorBetas: Sequence[float],
    factorPremiums: Sequence[float],
) -> float:
    """#455"""
    return float(riskFree + activeFactorReturn(factorBetas, factorPremiums))


def olsFactorBetas(
    assetExcessReturns: Sequence[float],
    factorMatrix: Sequence[Sequence[float]],
) -> list[float]:
    """
    OLS betas: R = F β + ε  (no intercept — factors already excess).
    factorMatrix: rows = observations, cols = factors.
    """
    y = np.asarray(assetExcessReturns, dtype=np.float64)
    f = np.asarray(factorMatrix, dtype=np.float64)
    if y.ndim != 1 or f.ndim != 2 or y.shape[0] != f.shape[0] or y.size < 2:
        raise ValueError("olsFactorBetas dimension mismatch")
    beta, *_ = np.linalg.lstsq(f, y, rcond=None)
    return beta.astype(float).tolist()
