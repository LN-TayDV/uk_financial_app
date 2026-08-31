"""Time value of money — numpy textbook convention (#31–44 subset)."""
from __future__ import annotations

import numpy as np


def futureValue(presentValue: float, rate: float, periods: int) -> float:
    """#31 FV = PV(1+r)^n"""
    return float(presentValue * np.power(1.0 + rate, periods))


def presentValue(futureValueAmount: float, rate: float, periods: int) -> float:
    """#32 PV = FV/(1+r)^n"""
    return float(futureValueAmount / np.power(1.0 + rate, periods))


def rateFromFvPv(futureValueAmount: float, presentValueAmount: float, periods: int) -> float:
    """#33"""
    return float(np.power(futureValueAmount / presentValueAmount, 1.0 / periods) - 1.0)


def periodsFromFvPv(futureValueAmount: float, presentValueAmount: float, rate: float) -> float:
    """#34"""
    return float(np.log(futureValueAmount / presentValueAmount) / np.log(1.0 + rate))


def futureValueAnnuity(payment: float, rate: float, periods: int) -> float:
    """#35"""
    if abs(rate) < 1e-15:
        return float(payment * periods)
    return float(payment * (np.power(1.0 + rate, periods) - 1.0) / rate)


def presentValueAnnuity(payment: float, rate: float, periods: int) -> float:
    """#36"""
    if abs(rate) < 1e-15:
        return float(payment * periods)
    return float(payment * (1.0 - 1.0 / np.power(1.0 + rate, periods)) / rate)


def futureValueAnnuityDue(payment: float, rate: float, periods: int) -> float:
    """#37"""
    return float(futureValueAnnuity(payment, rate, periods) * (1.0 + rate))


def presentValueAnnuityDue(payment: float, rate: float, periods: int) -> float:
    """#38"""
    return float(presentValueAnnuity(payment, rate, periods) * (1.0 + rate))


def presentValuePerpetuity(cashFlow: float, rate: float) -> float:
    """#39"""
    return float(cashFlow / rate)


def presentValueGrowingPerpetuity(cashFlow1: float, rate: float, growth: float) -> float:
    """#40"""
    if rate <= growth:
        raise ValueError("rate must exceed growth")
    return float(cashFlow1 / (rate - growth))


def presentValueGrowingAnnuity(
    payment: float, rate: float, growth: float, periods: int
) -> float:
    """#41"""
    if rate <= growth:
        raise ValueError("rate must exceed growth")
    ratio = (1.0 + growth) / (1.0 + rate)
    return float(payment / (rate - growth) * (1.0 - np.power(ratio, periods)))


def effectiveAnnualRate(apr: float, compoundingPerYear: int) -> float:
    m = float(compoundingPerYear)
    return float(np.power(1.0 + apr / m, m) - 1.0)


def annualPercentageRate(ear: float, compoundingPerYear: int) -> float:
    m = float(compoundingPerYear)
    return float(m * (np.power(1.0 + ear, 1.0 / m) - 1.0))


def futureValueContinuousCompounding(presentValue: float, rate: float, time: float) -> float:
    return float(presentValue * np.exp(rate * time))


def presentValueContinuousCompounding(futureValueAmount: float, rate: float, time: float) -> float:
    return float(futureValueAmount * np.exp(-rate * time))


def requiredPeriodicContribution(futureGoal: float, rate: float, periods: int) -> float:
    """PMT so FV annuity reaches goal: PMT = FV · r / ((1+r)^n − 1)"""
    factor = np.power(1.0 + rate, periods) - 1.0
    return float(futureGoal * rate / factor)


def sustainableWithdrawal(portfolioValue: float, rate: float, periods: int) -> float:
    return float(portfolioValue / presentValueAnnuity(1.0, rate, periods))


def taxEquivalentYield(taxFreeYield: float, marginalTaxRate: float) -> float:
    return float(taxFreeYield / (1.0 - marginalTaxRate))


def afterTaxReturn(preTaxReturn: float, marginalTaxRate: float) -> float:
    return float(preTaxReturn * (1.0 - marginalTaxRate))
