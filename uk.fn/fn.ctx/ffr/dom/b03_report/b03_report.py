"""ffr.dom.b03_report — Domain entities for CAS-003 B03 Cash Flow Statement Report."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class Money:
    """Money value with currency and unit."""

    value: float
    currency: str = "VND"
    unit: str = "ty"  # tỷ

    def to_dict(self) -> dict[str, Any]:
        return {
            "value": self.value,
            "currency": self.currency,
            "unit": self.unit,
        }


@dataclass(frozen=True)
class B03RowDTO:
    """One line item in the B03 filing."""

    group: str  # 'OPERATING' | 'INVESTING' | 'FINANCING'
    code: str  # e.g. '01', '02'
    label: str  # Vietnamese label
    current_year: Money | None
    prior_year: Money | None
    is_total: bool = False

    def to_dict(self) -> dict[str, Any]:
        return {
            "group": self.group,
            "code": self.code,
            "label": self.label,
            "currentYear": self.current_year.to_dict() if self.current_year else None,
            "priorYear": self.prior_year.to_dict() if self.prior_year else None,
            "isTotal": self.is_total,
        }


@dataclass(frozen=True)
class B03FilingDTO:
    """Single period filing (2-column)."""

    period_id: str
    method: str  # 'DIRECT' | 'INDIRECT'
    accounting_standard: str  # 'VAS' | 'IFRS'
    header: dict[str, str]
    rows: list[B03RowDTO]
    cash_beginning: Money
    cash_ending: Money
    prior_year: Money

    def to_dict(self) -> dict[str, Any]:
        return {
            "periodId": self.period_id,
            "method": self.method,
            "accountingStandard": self.accounting_standard,
            "header": self.header,
            "rows": [r.to_dict() for r in self.rows],
            "cashBeginning": self.cash_beginning.to_dict(),
            "cashEnding": self.cash_ending.to_dict(),
            "priorYear": self.prior_year.to_dict(),
        }


@dataclass(frozen=True)
class B03RangeDTO:
    """5-year matrix view."""

    anchor_year: int
    years: list[int]
    rows: list[B03RowDTO]

    def to_dict(self) -> dict[str, Any]:
        return {
            "anchorYear": self.anchor_year,
            "years": self.years,
            "rows": [r.to_dict() for r in self.rows],
        }


@dataclass(frozen=True)
class B03GenerateResult:
    """Result of GT method computation."""

    rows: list[B03RowDTO]
    cash_beginning: Money
    cash_ending: Money

    def to_dict(self) -> dict[str, Any]:
        return {
            "rows": [r.to_dict() for r in self.rows],
            "cashBeginning": self.cash_beginning.to_dict(),
            "cashEnding": self.cash_ending.to_dict(),
        }


@dataclass(frozen=True)
class CrossCheckResult:
    """Reconciliation vs CF-01."""

    b03_ending: Money
    cf01_ending: Money
    delta: Money
    status: str  # 'MATCH' | 'MISMATCH'

    def to_dict(self) -> dict[str, Any]:
        return {
            "b03Ending": self.b03_ending.to_dict(),
            "cf01Ending": self.cf01_ending.to_dict(),
            "delta": self.delta.to_dict(),
            "status": self.status,
        }


@dataclass(frozen=True)
class B03Query:
    period_id: str
    method: str  # 'DIRECT' | 'INDIRECT'


@dataclass(frozen=True)
class B03RangeQuery:
    to_year: int
    years: int = 5
    method: str = "DIRECT"


@dataclass(frozen=True)
class B03ExportQuery:
    period_id: str


@dataclass(frozen=True)
class B03GenerateCommand:
    period_id: str
    method: str


@dataclass(frozen=True)
class B03ImportCommand:
    period_id: str
    rows: list[B03RowDTO]
    source: str  # 'DATA-02' | 'MANUAL'