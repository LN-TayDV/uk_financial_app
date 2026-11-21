"""APV / unlevered PV schedules — numpy (#227, #439–444)."""
from __future__ import annotations

from typing import Sequence

import numpy as np


def presentValuePeriodOneFlows(rate: float, cashFlows: Sequence[float]) -> float:
    """Σ CF_t / (1+r)^t for t=1..n (UFCF / shield / distress schedules)."""
    cf = np.asarray(cashFlows, dtype=np.float64)
    if cf.size == 0:
        return 0.0
    t = np.arange(1, cf.size + 1, dtype=np.float64)
    return float(np.sum(cf / np.power(1.0 + rate, t)))


def unleveredFirmValue(unleveredCostOfCapital: float, ufcf: Sequence[float]) -> float:
    """#227"""
    return presentValuePeriodOneFlows(unleveredCostOfCapital, ufcf)


def adjustedPresentValue(
    unleveredNpv: float, pvTaxShields: float, pvDistressCosts: float
) -> float:
    """#226 / APV identity"""
    return float(unleveredNpv + pvTaxShields - pvDistressCosts)


def presentValueInterestTaxShieldSchedule(
    interestExpenseByPeriod: Sequence[float],
    taxRate: float,
    discountRate: float,
) -> float:
    """#440"""
    interest = np.asarray(interestExpenseByPeriod, dtype=np.float64)
    shields = taxRate * interest
    return presentValuePeriodOneFlows(discountRate, shields)


def presentValueDistressCostSchedule(
    distressProbabilities: Sequence[float],
    distressCosts: Sequence[float],
    discountRate: float,
) -> float:
    """#441"""
    p = np.asarray(distressProbabilities, dtype=np.float64)
    c = np.asarray(distressCosts, dtype=np.float64)
    if p.shape != c.shape:
        raise ValueError("array length mismatch")
    return presentValuePeriodOneFlows(discountRate, p * c)


def distressProbabilityFromInterestCoverage(interestCoverageRatio: float) -> float:
    """#442 step function"""
    if interestCoverageRatio < 1.0:
        return 0.35
    if interestCoverageRatio < 1.5:
        return 0.20
    if interestCoverageRatio < 2.5:
        return 0.10
    return 0.03


def directBankruptcyCost(firmValue: float, directCostFraction: float) -> float:
    """#443"""
    return float(firmValue * directCostFraction)


def adjustedPresentValueWithIndirectDistress(
    baseApv: float, indirectDistressCostPv: float
) -> float:
    """#444"""
    return float(baseApv - indirectDistressCostPv)


def adjustedPresentValueFull(
    unleveredCostOfCapital: float,
    unleveredFreeCashFlows: Sequence[float],
    interestExpenseByPeriod: Sequence[float],
    taxRate: float,
    distressProbabilities: Sequence[float],
    distressCosts: Sequence[float],
    discountRateForShieldsAndDistress: float,
) -> float:
    """#439"""
    vu = unleveredFirmValue(unleveredCostOfCapital, unleveredFreeCashFlows)
    pvShield = presentValueInterestTaxShieldSchedule(
        interestExpenseByPeriod, taxRate, discountRateForShieldsAndDistress
    )
    pvDistress = presentValueDistressCostSchedule(
        distressProbabilities, distressCosts, discountRateForShieldsAndDistress
    )
    return adjustedPresentValue(vu, pvShield, pvDistress)


def apvDebtSweep(
    unleveredCostOfCapital: float,
    unleveredFreeCashFlows: Sequence[float],
    costOfDebt: float,
    taxRate: float,
    debtLevels: Sequence[float],
    firmValue: float,
    ebit: float,
    shieldDiscountRate: float,
    directDistressCostFraction: float,
) -> list[float]:
    """
    Vector APV across debt levels (shared UFCF schedule).
    Interest = Rd·D each period; distress prob from coverage EBIT/interest.
    """
    periods = len(unleveredFreeCashFlows)
    out: list[float] = []
    for debt in debtLevels:
        interest = float(costOfDebt) * float(debt)
        interestSched = [interest] * periods
        coverage = float("inf") if interest == 0 else float(ebit) / interest
        prob = distressProbabilityFromInterestCoverage(coverage)
        cost = directBankruptcyCost(firmValue, directDistressCostFraction)
        out.append(
            adjustedPresentValueFull(
                unleveredCostOfCapital,
                unleveredFreeCashFlows,
                interestSched,
                taxRate,
                [prob] * periods,
                [cost] * periods,
                shieldDiscountRate,
            )
        )
    return out
