"""ffr.ws.order.OrderWebService — REST facade for financial orders."""
from __future__ import annotations

from typing import Any, Optional

from ffr.app.find.order.order_finder import OrderFinder
from ffr.infra.repository.order.in_memory_order_repository import (
    InMemoryOrderRepository,
)

_repo = InMemoryOrderRepository()
_finder = OrderFinder(_repo)


class OrderWebService:
    """Java @RestController ctx/ffr/order — Django/Ninja equivalent."""

    def __init__(self, orderFinder: OrderFinder | None = None) -> None:
        self.orderFinder = orderFinder or _finder

    def get(self, id: str) -> Optional[OrderFinder.OrderDto]:
        return self.orderFinder.find(id)


def getOrder(id: str) -> Any:
    dto = _finder.find(id)
    if dto is None:
        return None
    return {"id": dto.id, "title": dto.title, "status": dto.status}


def buildRouter():
    """Lazy Ninja router (requires Django settings)."""
    from ninja import Router

    router = Router(tags=["ffr-order"])

    @router.get("/{id}")
    def _get(request, id: str) -> Any:
        return getOrder(id)

    return router


router = None  # populated by host when Django is configured
