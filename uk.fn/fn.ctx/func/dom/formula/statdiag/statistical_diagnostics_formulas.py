"""StatisticalDiagnosticsFormulas — Decimal facade for formulas #511-519.

Same Decimal<->float bridge convention as every other *Formulas class (see
func.dom.formula.ratio.financial_ratio_formulas for the pattern). These are the SAME Formula
Evaluate primitive as #1-510 — this module lives outside func/dom/formula/<category>/ only because
it is a new, additive category (STATISTICAL_DIAGNOSTICS) kept isolated from the auto-generated
#1-510 dispatch files for review safety, per the Phase A scope decision recorded in the
implementation audit. Conceptually one Formula Registry, per Architecture Contract point 2.
"""
from __future__ import annotations

from decimal import Decimal
from typing import Optional, Sequence

from func.dom.formula.native import bridge as B
from func.dom.formula.native import econometrics_diagnostics as K


class StatisticalDiagnosticsFormulas:
    @staticmethod
    def rSquared(rss: Decimal, tss: Decimal) -> Decimal:
        return B.dCall(K.rSquared, rss, tss)

    @staticmethod
    def adjustedRSquared(rSquaredValue: Decimal, n: Decimal, k: Decimal) -> Decimal:
        return B.dCall(K.adjustedRSquared, rSquaredValue, n, k)

    @staticmethod
    def tStatistic(coefficient: Decimal, standardError: Decimal, hypothesizedValue: Decimal) -> Decimal:
        return B.dCall(K.tStatistic, coefficient, standardError, hypothesizedValue)

    @staticmethod
    def fStatistic(rSquaredValue: Decimal, n: Decimal, k: Decimal) -> Decimal:
        return B.dCall(K.fStatistic, rSquaredValue, n, k)

    @staticmethod
    def durbinWatson(residuals: Sequence[Decimal]) -> Decimal:
        return B.d(K.durbinWatson(B.fSeq(residuals)))

    @staticmethod
    def jarqueBera(residuals: Sequence[Decimal]) -> Decimal:
        return B.d(K.jarqueBera(B.fSeq(residuals)))

    @staticmethod
    def akaikeInformationCriterion(rss: Decimal, n: Decimal, k: Decimal) -> Decimal:
        return B.dCall(K.akaikeInformationCriterion, rss, n, k)

    @staticmethod
    def bayesianInformationCriterion(rss: Decimal, n: Decimal, k: Decimal) -> Decimal:
        return B.dCall(K.bayesianInformationCriterion, rss, n, k)

    @staticmethod
    def augmentedDickeyFullerStatistic(series: Sequence[Decimal], lags: Optional[Decimal]) -> Decimal:
        lag_arg = None if lags is None or lags < 0 else float(lags)
        return B.d(K.augmentedDickeyFullerStatistic(B.fSeq(series), lag_arg))
