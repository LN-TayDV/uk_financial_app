"""InMemoryCashFlowStatementRepository — In-memory implementation cho testing/dev.

Production sẽ thay bằng DB repository (PostgreSQL, v.v.).
"""
from __future__ import annotations

from threading import RLock

from ffr.dom.cashflow.cash_flow_statement import CashFlowStatement
from ffr.dom.cashflow.cash_flow_statement_repository import CashFlowStatementRepository


class InMemoryCashFlowStatementRepository(CashFlowStatementRepository):
    """In-memory repository cho cash flow statement (testing/dev only)."""

    def __init__(self) -> None:
        self._store: dict[tuple[str, str], CashFlowStatement] = {}
        self._lock = RLock()

    def findByPeriodAndAccount(self, period_id: str, account_id: str) -> CashFlowStatement | None:
        """Tìm statement theo (period_id, account_id)."""
        key = (period_id, account_id)
        with self._lock:
            return self._store.get(key)

    def save(self, statement: CashFlowStatement) -> None:
        """Lưu statement (upsert)."""
        key = (statement.periodId, statement.accountId)
        with self._lock:
            self._store[key] = statement

    def delete(self, period_id: str, account_id: str) -> bool:
        """Xoá statement. Trả True nếu tìm thấy."""
        key = (period_id, account_id)
        with self._lock:
            if key in self._store:
                del self._store[key]
                return True
            return False