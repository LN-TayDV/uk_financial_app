"""CBM valuation model kernels — float kernels for formulas #520-521 (CBM_VALUATION_MODEL).

Additive extension of the Formula Registry, following the same isolation convention as
native/econometrics_diagnostics.py (#511-519): learned from studying the CBM Excel valuation
model (FIN-VALUE_DB / FIN-VALUE_CWS sheets, see docs/research/system_audit/T033_PHASE_A_CBM_EXCEL_MODEL.md)
and promoted to reusable, backend-canonical formulas so cbm/101/a's live pilot engine can call a
real catalog formula instead of replaying an inline Excel cell-formula string.
"""
from __future__ import annotations

from typing import Sequence

import numpy as np


def buildUpDiscountRate(components: Sequence[float]) -> float:
    """Build-up method discount rate: sum of risk-free rate + risk premium components.

    Mirrors the Excel model's ``=SUM(C12:C40)`` on FIN-VALUE_DB (risk-free rate, equity risk
    premium, size premium, company-specific risk factors stacked as one column range).
    """
    values = np.asarray(list(components), dtype=np.float64)
    if values.size == 0:
        raise ValueError("Danh sách thành phần suất chiết khấu không được rỗng.")
    return float(np.sum(values))


def capTableSharesIssued(existingShares: float, newInvestorOwnershipPct: float) -> float:
    """New shares issued to a new investor to reach a target post-money ownership percentage.

    Solves the classic dilution equation ``newShares = existingShares / (1 - targetPct) -
    existingShares``, mirroring the Excel model's ``=D47/(1-G52)-D47`` on FIN-VALUE_CWS.
    """
    if not (0.0 < newInvestorOwnershipPct < 1.0):
        raise ValueError(
            "Tỷ lệ sở hữu nhà đầu tư mới phải nằm trong khoảng (0, 1)"
            f"; giá trị hiện tại: {newInvestorOwnershipPct}."
        )
    return float(existingShares / (1.0 - newInvestorOwnershipPct) - existingShares)


__all__ = ["buildUpDiscountRate", "capTableSharesIssued"]
