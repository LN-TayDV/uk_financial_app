"""ffr.dom.cash_position — Domain entities for CAS-001 Cash Position Dashboard."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, datetime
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
class CashPositionResponse:
    """One row per bank account in cash position."""

    id: str
    account_id: str
    account_name: str
    available_balance: Money
    pending_balance: Money
    as_of: str  # ISO datetime
    source: str  # 'MANUAL' | 'FEED' | 'IMPORT'

    def to_dict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "accountId": self.account_id,
            "accountName": self.account_name,
            "availableBalance": self.available_balance.to_dict(),
            "pendingBalance": self.pending_balance.to_dict(),
            "asOf": self.as_of,
            "source": self.source,
        }


@dataclass(frozen=True)
class CashSummaryDTO:
    """Liquidity ratios summary."""

    total_available: Money
    net_cash_flow: Money
    quick_ratio: float
    cash_ratio: float
    as_of: str  # ISO datetime

    def to_dict(self) -> dict[str, Any]:
        return {
            "totalAvailable": self.total_available.to_dict(),
            "netCashFlow": self.net_cash_flow.to_dict(),
            "quickRatio": self.quick_ratio,
            "cashRatio": self.cash_ratio,
            "asOf": self.as_of,
        }


@dataclass(frozen=True)
class BankTransactionDTO:
    """Individual transaction line."""

    id: str
    transaction_date: str  # ISO date
    description: str
    inflow: Money | None
    outflow: Money | None
    balance_after: Money
    source: str  # 'MANUAL' | 'FEED' | 'IMPORT'
    reconciliation_status: str  # 'RECONCILED' | 'PENDING' | 'UNRECONCILED'

    def to_dict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "transactionDate": self.transaction_date,
            "description": self.description,
            "inflow": self.inflow.to_dict() if self.inflow else None,
            "outflow": self.outflow.to_dict() if self.outflow else None,
            "balanceAfter": self.balance_after.to_dict(),
            "source": self.source,
            "reconciliationStatus": self.reconciliation_status,
        }


@dataclass(frozen=True)
class CashPositionListResponse:
    """Full response for cash position dashboard."""

    positions: list[CashPositionResponse]
    summary: CashSummaryDTO
    transactions: list[BankTransactionDTO]
    pagination: dict[str, Any] | None = None

    def to_dict(self) -> dict[str, Any]:
        return {
            "positions": [p.to_dict() for p in self.positions],
            "summary": self.summary.to_dict(),
            "transactions": [t.to_dict() for t in self.transactions],
            "pagination": self.pagination,
        }


@dataclass(frozen=True)
class CashPositionQuery:
    account_id: str | None = None
    from_date: str | None = None
    to_date: str | None = None
    currency: str = "VND"


@dataclass(frozen=True)
class CashSummaryQuery:
    account_id: str | None = None
    currency: str = "VND"


@dataclass(frozen=True)
class RefreshCommand:
    account_id: str


@dataclass(frozen=True)
class RefreshResult:
    success: bool
    updated_count: int
    error: str | None = None

    def to_dict(self) -> dict[str, Any]:
        return {
            "success": self.success,
            "updatedCount": self.updated_count,
            "error": self.error,
        }