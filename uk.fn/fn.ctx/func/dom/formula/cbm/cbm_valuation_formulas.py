"""CbmValuationFormulas — Decimal facade for formulas #520-521.

Same Decimal<->float bridge convention as every other *Formulas class (see
func.dom.formula.statdiag.statistical_diagnostics_formulas for the pattern this file mirrors).
Lives outside func/dom/formula/<category>/ only because it is a new, additive category
(CBM_VALUATION_MODEL) kept isolated from the auto-generated #1-510 dispatch files for review
safety, per the same "additive extension" precedent as STATISTICAL_DIAGNOSTICS #511-519.
Conceptually one Formula Registry, per Architecture Contract point 2.
"""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.native import bridge as B
from func.dom.formula.native import cbm_valuation as K


class CbmValuationFormulas:
    @staticmethod
    def buildUpDiscountRate(components: Sequence[Decimal]) -> Decimal:
        return B.d(K.buildUpDiscountRate(B.fSeq(components)))

    @staticmethod
    def capTableSharesIssued(existingShares: Decimal, newInvestorOwnershipPct: Decimal) -> Decimal:
        return B.dCall(K.capTableSharesIssued, existingShares, newInvestorOwnershipPct)
