"""ffr.infra.cash_position — In-memory repository impl for CAS-001."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, datetime
from typing import Optional

from ffr.dom.cash_position.cash_position import (
    BankTransactionDTO,
    CashPositionListResponse,
    CashPositionQuery,
    CashPositionResponse,
    CashSummaryDTO,
    CashSummaryQuery,
    Money,
    RefreshCommand,
    RefreshResult,
)
from ffr.dom.cash_position.repository import CashPositionRepository


@dataclass
class _PositionRow:
    id: str
    account_id: str
    account_name: str
    available_balance: float
    pending_balance: float
    as_of: str
    source: str


@dataclass
class _TransactionRow:
    id: str
    transaction_date: str
    description: str
    inflow: float | None
    outflow: float | None
    balance_after: float
    source: str
    reconciliation_status: str


class InMemoryCashPositionRepository(CashPositionRepository):
    """Triển khai in-memory (dev/prototype) của CashPositionRepository."""

    def __init__(self) -> None:
        self._positions: dict[str, _PositionRow] = {}
        self._transactions: list[_TransactionRow] = []
        self._seed_defaults()

    def _seed_defaults(self) -> None:
        # Seed bank account positions
        now = datetime(2026, 9, 30, 10, 0, 0)
        positions = [
            _PositionRow("POS-001", "BA-001", "TK Chính VND", 150.5, 2.3, now.isoformat(), "FEED"),
            _PositionRow("POS-002", "BA-002", "TK Phụ VND", 25.0, 0.0, now.isoformat(), "FEED"),
            _PositionRow("POS-003", "BA-003", "TK USD", 12.5, 0.5, now.isoformat(), "IMPORT"),
        ]
        for p in positions:
            self._positions[p.id] = p

        # Seed transactions (last 30 days)
        import random
        base_date = date(2026, 9, 1)
        balance = 188.0
        for i in range(25):
            txn_date = base_date.replace(day=min(i + 1, 28))
            is_inflow = random.choice([True, False])
            amount = round(random.uniform(0.5, 15.0), 1)
            if is_inflow:
                inflow = amount
                outflow = None
                balance += amount
            else:
                inflow = None
                outflow = amount
                balance -= amount

            self._transactions.append(
                _TransactionRow(
                    id=f"TXN-{i+1:03d}",
                    transaction_date=txn_date.isoformat(),
                    description=f"Giao dịch {'thu' if is_inflow else 'chi'} #{i+1}",
                    inflow=inflow,
                    outflow=outflow,
                    balance_after=round(balance, 1),
                    source=random.choice(["FEED", "MANUAL", "IMPORT"]),
                    reconciliation_status=random.choice(["RECONCILED", "PENDING", "UNRECONCILED"]),
                )
            )
        # Sort by date desc
        self._transactions.sort(key=lambda x: x.transaction_date, reverse=True)

    def get_cash_position(self, query: CashPositionQuery) -> CashPositionListResponse:
        positions = list(self._positions.values())

        # Filter by account_id if provided
        if query.account_id:
            positions = [p for p in positions if p.account_id == query.account_id]

        # Filter transactions by date range
        transactions = self._transactions
        if query.from_date:
            transactions = [t for t in transactions if t.transaction_date >= query.from_date]
        if query.to_date:
            transactions = [t for t in transactions if t.transaction_date <= query.to_date]

        # Build response objects
        pos_responses = [
            CashPositionResponse(
                id=p.id,
                account_id=p.account_id,
                account_name=p.account_name,
                available_balance=Money(p.available_balance),
                pending_balance=Money(p.pending_balance),
                as_of=p.as_of,
                source=p.source,
            )
            for p in positions
        ]

        # Summary
        total_available = sum(p.available_balance for p in positions)
        total_pending = sum(p.pending_balance for p in positions)
        net_cf = sum(
            (t.inflow or 0) - (t.outflow or 0) for t in self._transactions
        )

        summary = CashSummaryDTO(
            total_available=Money(total_available),
            net_cash_flow=Money(net_cf),
            quick_ratio=1.6,
            cash_ratio=1.2,
            as_of=datetime.now().isoformat(),
        )

        txn_responses = [
            BankTransactionDTO(
                id=t.id,
                transaction_date=t.transaction_date,
                description=t.description,
                inflow=Money(t.inflow) if t.inflow else None,
                outflow=Money(t.outflow) if t.outflow else None,
                balance_after=Money(t.balance_after),
                source=t.source,
                reconciliation_status=t.reconciliation_status,
            )
            for t in transactions[:20]  # pagination: 20 per page
        ]

        return CashPositionListResponse(
            positions=pos_responses,
            summary=summary,
            transactions=txn_responses,
            pagination={
                "current": 1,
                "pageSize": 20,
                "total": len(transactions),
                "totalPages": (len(transactions) + 19) // 20,
            },
        )

    def get_cash_summary(self, query: CashSummaryQuery) -> CashSummaryDTO:
        positions = list(self._positions.values())
        if query.account_id:
            positions = [p for p in positions if p.account_id == query.account_id]

        total_available = sum(p.available_balance for p in positions)
        net_cf = sum(
            (t.inflow or 0) - (t.outflow or 0) for t in self._transactions
        )

        return CashSummaryDTO(
            total_available=Money(total_available),
            net_cash_flow=Money(net_cf),
            quick_ratio=1.6,
            cash_ratio=1.2,
            as_of=datetime.now().isoformat(),
        )

    def refresh_position(self, cmd: RefreshCommand) -> RefreshResult:
        # Mock refresh - in real implementation would call feed/import
        return RefreshResult(
            success=True,
            updated_count=len(self._positions),
            error=None,
        )