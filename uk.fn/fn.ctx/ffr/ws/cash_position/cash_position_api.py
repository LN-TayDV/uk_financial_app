"""ffr.ws.cash_position — Ninja API endpoints for CAS-001 Cash Position.

Thin facade over CashPositionApplicationService. No business logic here.
"""

from __future__ import annotations

from typing import Any

from ninja import Router

from ffr.app.cash_position.application_service import CashPositionApplicationService
from ffr.dom.cash_position.cash_position import (
    CashPositionQuery,
    CashSummaryQuery,
    RefreshCommand,
)
from ffr.infra.cash_position.in_memory_cash_position_repository import InMemoryCashPositionRepository

router = Router(tags=["cash-position"])

_repo = InMemoryCashPositionRepository()
_service = CashPositionApplicationService(_repo)


@router.get("/cf/position")
def get_cash_position(
    request,
    account_id: str | None = None,
    from_date: str | None = None,
    to_date: str | None = None,
    currency: str = "VND",
) -> dict[str, Any]:
    """GET /api/cf/position → CashPositionListResponse."""
    query = CashPositionQuery(
        account_id=account_id,
        from_date=from_date,
        to_date=to_date,
        currency=currency,
    )
    result = _service.get_cash_position(query)
    return result.to_dict()


@router.get("/cf/position/summary")
def get_cash_summary(
    request,
    account_id: str | None = None,
    currency: str = "VND",
) -> dict[str, Any]:
    """GET /api/cf/position/summary → CashSummaryDTO."""
    query = CashSummaryQuery(account_id=account_id, currency=currency)
    result = _service.get_cash_summary(query)
    return result.to_dict()


@router.post("/cf/position/refresh")
def refresh_position(request, payload: dict[str, Any]) -> dict[str, Any]:
    """POST /api/cf/position/refresh → RefreshResult."""
    cmd = RefreshCommand(account_id=payload["accountId"])
    result = _service.refresh_position(cmd)
    return result.to_dict()