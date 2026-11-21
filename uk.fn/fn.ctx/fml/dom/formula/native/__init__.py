"""
Python-native financial stack for ``dom.formula`` (fn.ctx only).

Layers: native kernels → mathlib / FinanceMath → *Formulas → evaluate(#1–510).
Stack: numpy · pandas · scipy · numpy-financial.
CẤM import from ``uk.core`` common.
"""
from __future__ import annotations

from fml.dom.formula.native import linalg
from fml.dom.formula.native.cashflow import irr, mirr, npv, npvBatch
from fml.dom.formula.native.distributions import normCdf, normPdf, normPpf
from fml.dom.formula.native.stats_tools import covarianceMatrix, linregress

__all__ = [
    "npv",
    "npvBatch",
    "irr",
    "mirr",
    "normCdf",
    "normPdf",
    "normPpf",
    "covarianceMatrix",
    "linregress",
    "linalg",
]
