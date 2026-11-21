"""Structured product / ABS kernels — numpy (#286–295)."""
from __future__ import annotations

from typing import Sequence

import numpy as np


def _weightedAverage(balances: Sequence[float], values: Sequence[float]) -> float:
    b = np.asarray(balances, dtype=np.float64)
    v = np.asarray(values, dtype=np.float64)
    if b.size == 0 or b.shape != v.shape:
        raise ValueError("arrays same nonzero length")
    return float((b @ v) / np.sum(b))


def weightedAverageCoupon(
    balances: Sequence[float], couponRates: Sequence[float]
) -> float:
    return _weightedAverage(balances, couponRates)


def weightedAverageMaturity(
    balances: Sequence[float], remainingTerms: Sequence[float]
) -> float:
    return _weightedAverage(balances, remainingTerms)


def poolFactor(currentBalance: float, originalBalance: float) -> float:
    return float(currentBalance / originalBalance)


def overcollateralizationRatio(collateralValue: float, trancheNotional: float) -> float:
    return float(collateralValue / trancheNotional)


def subordinationCreditEnhancement(
    juniorTrancheBalance: float, totalPoolBalance: float
) -> float:
    return float(juniorTrancheBalance / totalPoolBalance)


def firstLossAllocation(poolLoss: float, firstLossTrancheSize: float) -> float:
    return float(min(poolLoss, firstLossTrancheSize))


def seniorTrancheLoss(poolLoss: float, subordinatedTrancheSize: float) -> float:
    return float(max(0.0, poolLoss - subordinatedTrancheSize))


def absYield(
    couponCashFlow: float, principalAmortization: float, tranchePrice: float
) -> float:
    return float((couponCashFlow + principalAmortization) / tranchePrice)


def cprFromSingleMonthlyMortality(singleMonthlyMortality: float) -> float:
    return float(1.0 - (1.0 - singleMonthlyMortality) ** 12)


def annualizedDefaultRateFromMonthly(monthlyDefaultRate: float) -> float:
    return float(1.0 - (1.0 - monthlyDefaultRate) ** 12)
