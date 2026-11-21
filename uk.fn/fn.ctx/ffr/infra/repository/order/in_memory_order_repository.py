"""ffr.infra.repository.order.InMemoryOrderRepository — dev in-memory store."""
from __future__ import annotations

from threading import RLock
from typing import Dict, Optional

from ffr.dom.order.financial_order import FinancialOrder
from ffr.dom.order.order_id import OrderId
from ffr.dom.order.order_repository import OrderRepository
from ffr.dom.order.order_status import OrderStatus


class InMemoryOrderRepository(OrderRepository):
    """開発用インメモリ実装 — 本番は JPA 等に差し替え."""

    def __init__(self) -> None:
        self._lock = RLock()
        self._store: Dict[str, FinancialOrder] = {}
        self._store["ORD-001"] = FinancialOrder(
            OrderId("ORD-001"),
            "Sample financial order",
            OrderStatus.DRAFT,
        )

    def findById(self, id: OrderId) -> Optional[FinancialOrder]:
        with self._lock:
            return self._store.get(id.value())

    def save(self, order: FinancialOrder) -> None:
        with self._lock:
            self._store[order.getId().value()] = order
