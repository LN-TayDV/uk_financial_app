"""CashFlowStatementRepository — Repository interface cho cash flow statement (ACC-001)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.cashflow.cash_flow_statement import CashFlowStatement


class CashFlowStatementRepository(ABC):
    """Repository interface cho cash flow statement."""

    @abstractmethod
    def findByPeriodAndAccount(self, period_id: str, account_id: str) -> CashFlowStatement | None:
        """Tìm statement theo period + account. Trả None nếu chưa có."""
        pass

    @abstractmethod
    def save(self, statement: CashFlowStatement) -> None:
        """Lưu statement (upsert)."""
        pass

    @abstractmethod
    def delete(self, period_id: str, account_id: str) -> bool:
        """Xoá statement. Trả True nếu tìm thấy."""
        pass