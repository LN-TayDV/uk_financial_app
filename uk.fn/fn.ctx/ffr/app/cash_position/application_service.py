"""ffr.app.cash_position — Application service for CAS-001."""

from __future__ import annotations

from ffr.dom.cash_position.cash_position import (
    CashPositionListResponse,
    CashPositionQuery,
    CashSummaryDTO,
    CashSummaryQuery,
    RefreshCommand,
    RefreshResult,
)
from ffr.dom.cash_position.repository import CashPositionRepository


class CashPositionApplicationService:
    """Orchestrates CashPositionRepository for CAS-001 (UC-CF-01)."""

    def __init__(self, repository: CashPositionRepository) -> None:
        self._repo = repository

    def get_cash_position(self, query: CashPositionQuery) -> CashPositionListResponse:
        return self._repo.get_cash_position(query)

    def get_cash_summary(self, query: CashSummaryQuery) -> CashSummaryDTO:
        return self._repo.get_cash_summary(query)

    def refresh_position(self, cmd: RefreshCommand) -> RefreshResult:
        return self._repo.refresh_position(cmd)