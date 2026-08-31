"""Formula float math core — thin re-exports of ``formula.native``.

Keeps camelCase / legacy snake_case call-site signatures.
Pandas stays in ``period_frame`` / ``native.statements``.
"""
from __future__ import annotations

from typing import Sequence

import numpy as np

from func.dom.formula.native.capital import wacc as _wacc
from func.dom.formula.native.cashflow import irr as _irr
from func.dom.formula.native.cashflow import npv as _npv
from func.dom.formula.native.cashflow import npvBatch as _npvBatch
from func.dom.formula.native.cashflow_mgmt import millerOrrSpread as _millerOrr
from func.dom.formula.native.distributions import normCdf
from func.dom.formula.native.risk_return import dollarVar as _dollarVar
from func.dom.formula.native.stats_tools import covarianceMatrix
from func.dom.formula.native.stock import gordonGrowthPrice


def gordonGrowth(dividend1: float, requiredReturn: float, growth: float) -> float:
    return gordonGrowthPrice(dividend1, requiredReturn, growth)


def npv(rate: float, cash_flows: Sequence[float]) -> float:
    return _npv(rate, cash_flows)


def npvBatch(rates: Sequence[float], cash_flows: Sequence[float]) -> list[float]:
    return _npvBatch(rates, cash_flows)


def irr(cash_flows: Sequence[float], guess: float = 0.1, max_iter: int = 64) -> float:
    del max_iter  # retained for call-site compatibility
    return _irr(cash_flows, guess=guess)


def _normCdf(x: float | np.ndarray) -> float | np.ndarray:
    return normCdf(x)


def blackScholesCall(
    spot: float,
    strike: float,
    risk_free: float,
    time_to_maturity: float,
    volatility: float,
    dividend_yield: float = 0.0,
) -> float:
    from func.dom.formula.native.options import blackScholesCall as _bs

    return _bs(spot, strike, risk_free, time_to_maturity, volatility, dividend_yield)


def dollarVar(
    portfolio_value: float, mean_return: float, std_dev: float, z_score: float
) -> float:
    return _dollarVar(portfolio_value, mean_return, std_dev, z_score)


def millerOrrSpread(
    transaction_cost: float, cash_flow_variance: float, opportunity_cost: float
) -> float:
    return _millerOrr(transaction_cost, cash_flow_variance, opportunity_cost)


def wacc(
    weight_debt: float,
    cost_debt: float,
    tax_rate: float,
    weight_preferred: float,
    cost_preferred: float,
    weight_equity: float,
    cost_equity: float,
) -> float:
    return _wacc(
        weight_debt,
        cost_debt,
        tax_rate,
        weight_preferred,
        cost_preferred,
        weight_equity,
        cost_equity,
    )


__all__ = [
    "gordonGrowth",
    "npv",
    "npvBatch",
    "irr",
    "_normCdf",
    "blackScholesCall",
    "dollarVar",
    "millerOrrSpread",
    "wacc",
    "covarianceMatrix",
]
