"""IFRS 16 lease kernels — numpy (#246–255)."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Sequence

import numpy as np

from func.dom.formula.native.tvm import presentValueAnnuity


@dataclass(frozen=True, slots=True)
class LeasePeriodFloat:
    period: int
    openingLiability: float
    interestExpense: float
    principalRepayment: float
    leasePayment: float
    closingLiability: float
    rouAssetNet: float
    depreciationExpense: float


def presentValueOfPayments(rate: float, payments: Sequence[float]) -> float:
    p = np.asarray(list(payments), dtype=np.float64)
    if p.size == 0:
        return 0.0
    t = np.arange(1, p.size + 1, dtype=np.float64)
    return float(np.sum(p / np.power(1.0 + rate, t)))


def leaseLiabilityPresentValue(incrementalBorrowingRate: float, leasePayments: Sequence[float]) -> float:
    return presentValueOfPayments(incrementalBorrowingRate, leasePayments)


def levelPaymentLeaseLiability(
    payment: float, incrementalBorrowingRate: float, periods: int
) -> float:
    return presentValueAnnuity(payment, incrementalBorrowingRate, periods)


def rightOfUseAssetAtCommencement(
    leaseLiability: float,
    initialDirectCosts: float,
    prepaidLeasePayments: float,
    leaseIncentives: float,
) -> float:
    return float(
        leaseLiability + initialDirectCosts + prepaidLeasePayments - leaseIncentives
    )


def isShortTermLeaseExempt(leaseTermMonths: int, shortTermThresholdMonths: int) -> bool:
    return leaseTermMonths <= shortTermThresholdMonths


def buildAmortizationSchedule(
    openingLiability: float,
    rouAssetAtCommencement: float,
    incrementalBorrowingRate: float,
    leasePayments: Sequence[float],
) -> list[LeasePeriodFloat]:
    payments = list(leasePayments)
    if len(payments) == 0:
        raise ValueError("lease payments empty")
    periods = len(payments)
    dep = rouAssetAtCommencement / periods
    schedule: list[LeasePeriodFloat] = []
    liability = openingLiability
    rouNet = rouAssetAtCommencement
    for t, payment in enumerate(payments):
        opening = liability
        interest = opening * incrementalBorrowingRate
        principal = payment - interest
        closing = max(0.0, opening - principal)
        rouNet = max(0.0, rouNet - dep)
        schedule.append(
            LeasePeriodFloat(
                t + 1, opening, interest, principal, payment, closing, rouNet, dep
            )
        )
        liability = closing
    return schedule


def totalInterestExpense(interestByPeriod: Sequence[float]) -> float:
    return float(np.sum(np.asarray(list(interestByPeriod), dtype=np.float64)))


def remeasureLeaseLiability(
    newIncrementalBorrowingRate: float, remainingLeasePayments: Sequence[float]
) -> float:
    return presentValueOfPayments(newIncrementalBorrowingRate, remainingLeasePayments)


def remeasuredRightOfUseAsset(
    revisedLeaseLiability: float, priorLeaseLiability: float, priorRouAsset: float
) -> float:
    return float(revisedLeaseLiability + (priorRouAsset - priorLeaseLiability))


def variablePaymentLiabilityAdjustment(
    currentLiability: float, additionalVariablePaymentPv: float
) -> float:
    return float(currentLiability + additionalVariablePaymentPv)
