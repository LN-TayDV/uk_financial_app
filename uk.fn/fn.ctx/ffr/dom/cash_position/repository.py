"""ffr.dom.cash_position.repository — Repository port for CAS-001."""

from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.cash_position.cash_position import (
    CashPositionListResponse,
    CashPositionQuery,
    CashSummaryQuery,
    RefreshCommand,
    RefreshResult,
)


class CashPositionRepository(ABC):
    """Cổng truy xuất dữ liệu vị thế tiền mặt (CAS-001)."""

    @abstractmethod
    def get_cash_position(self, query: CashPositionQuery) -> CashPositionListResponse:
        """Lấy vị thế tiền mặt + giao dịch."""
        raise NotImplementedError

    @abstractmethod
    def get_cash_summary(self, query: CashSummaryQuery) -> CashSummaryDTO:
        """Lấy tóm tắt thanh khoản."""
        raise NotImplementedError

    @abstractmethod
    def refresh_position(self, cmd: RefreshCommand) -> RefreshResult:
        """Làm mới số dư từ feed/import."""
        raise NotImplementedError


# Need to import CashSummaryDTO for the abstract method
from ffr.dom.cash_position.cash_position import CashSummaryDTO  # noqa: E402