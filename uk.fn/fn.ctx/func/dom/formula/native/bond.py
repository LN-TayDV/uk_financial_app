"""Bond valuation kernels — numpy / numpy-financial (#45–52, #339–343)."""
from __future__ import annotations

from typing import Sequence

import numpy as np

from func.dom.formula.native.cashflow import irr as irrKernel


def couponPayment(couponRate: float, faceValue: float) -> float:
    """#46"""
    return float(couponRate * faceValue)


def bondPrice(
    couponPerPeriod: float, faceValue: float, ytm: float, periods: int
) -> float:
    """#45 PV coupons + PV face (periods start at t=1)."""
    if periods < 1:
        raise ValueError("periods must be >= 1")
    t = np.arange(1, periods + 1, dtype=np.float64)
    disc = np.power(1.0 + ytm, t)
    pvCoupons = float(np.sum(couponPerPeriod / disc))
    pvFace = float(faceValue / disc[-1])
    return pvCoupons + pvFace


def currentYield(annualCoupon: float, price: float) -> float:
    """#47"""
    return float(annualCoupon / price)


def couponCashFlows(
    couponPerPeriod: float, faceValue: float, periods: int
) -> list[float]:
    """#45 coupon schedule (last CF includes face)."""
    n = int(periods)
    if n < 1:
        raise ValueError("periods must be >= 1")
    flows = [couponPerPeriod] * (n - 1)
    flows.append(couponPerPeriod + faceValue)
    return flows


def yieldToMaturity(
    couponPerPeriod: float,
    faceValue: float,
    marketPrice: float,
    periods: int,
) -> float:
    """#48 YTM = IRR of [-price, coupons…, coupon+face]."""
    flows = [-float(marketPrice)] + couponCashFlows(
        couponPerPeriod, faceValue, periods
    )
    return float(irrKernel(flows, guess=0.05))


def capitalGainYield(ytm: float, currentYieldValue: float) -> float:
    """#49"""
    return float(ytm - currentYieldValue)


def macaulayDuration(cashFlows: Sequence[float], ytm: float) -> float:
    """#50 — CF_t at t=1..n"""
    cf = np.asarray(cashFlows, dtype=np.float64)
    if cf.size < 1:
        raise ValueError("cashFlows required")
    t = np.arange(1, cf.size + 1, dtype=np.float64)
    pv = cf / np.power(1.0 + ytm, t)
    price = float(np.sum(pv))
    return float(np.sum(t * pv) / price)


def modifiedDuration(macaulay: float, ytm: float) -> float:
    """#51"""
    return float(macaulay / (1.0 + ytm))


def convexity(cashFlows: Sequence[float], ytm: float, bondPriceValue: float) -> float:
    """#52"""
    cf = np.asarray(cashFlows, dtype=np.float64)
    t = np.arange(1, cf.size + 1, dtype=np.float64)
    pv = cf / np.power(1.0 + ytm, t)
    numerator = float(np.sum(pv * t * (t + 1.0)))
    denom = float(bondPriceValue * (1.0 + ytm) ** 2)
    return numerator / denom


def approximatePercentPriceChange(
    modifiedDur: float, convexityValue: float, yieldChange: float
) -> float:
    """#339"""
    return float(
        -modifiedDur * yieldChange + 0.5 * convexityValue * yieldChange * yieldChange
    )


def moneyDuration(modifiedDur: float, bondPriceValue: float) -> float:
    """#340"""
    return float(modifiedDur * bondPriceValue)


def priceValueOfBasisPoint(moneyDur: float) -> float:
    """#341"""
    return float(moneyDur * 0.0001)


def onePeriodForwardRate(spotRate1: float, spotRate2: float) -> float:
    """#342"""
    return float((1.0 + spotRate2) ** 2 / (1.0 + spotRate1) - 1.0)


def creditSpread(ytm: float, benchmarkYield: float) -> float:
    """#343"""
    return float(ytm - benchmarkYield)


def bondPriceSemiannualUs(
    annualCouponRate: float,
    faceValue: float,
    annualYtm: float,
    yearsToMaturity: int,
) -> float:
    coupon = annualCouponRate * faceValue / 2.0
    ytm = annualYtm / 2.0
    return bondPrice(coupon, faceValue, ytm, yearsToMaturity * 2)
