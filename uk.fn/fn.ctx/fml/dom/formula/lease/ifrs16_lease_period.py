"""Ifrs16LeasePeriod — one period of IFRS 16 lease liability amortization."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal


@dataclass(frozen=True, slots=True)
class Ifrs16LeasePeriod:
    period: int
    openingLiability: Decimal
    interestExpense: Decimal
    principalRepayment: Decimal
    leasePayment: Decimal
    closingLiability: Decimal
    rouAssetNet: Decimal
    depreciationExpense: Decimal
