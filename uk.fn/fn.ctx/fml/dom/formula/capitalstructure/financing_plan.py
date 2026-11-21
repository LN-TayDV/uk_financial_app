"""FinancingPlan — financing plan for EBIT-EPS comparison (RWJ Ch.16)."""
from __future__ import annotations

from dataclasses import dataclass, replace
from decimal import Decimal


@dataclass(frozen=True, slots=True)
class FinancingPlan:
    """Java record: name, interestExpense, sharesOutstanding, preferredDividends."""

    name: str
    interestExpense: Decimal
    sharesOutstanding: Decimal
    preferredDividends: Decimal

    @staticmethod
    def of(
        name: str,
        interestExpense: Decimal,
        sharesOutstanding: Decimal,
        preferredDividends: Decimal | None = None,
    ) -> "FinancingPlan":
        return FinancingPlan(
            name,
            interestExpense,
            sharesOutstanding,
            preferredDividends if preferredDividends is not None else Decimal(0),
        )

    def withPreferredDividends(self, preferredDividends: Decimal) -> "FinancingPlan":
        return replace(self, preferredDividends=preferredDividends)
