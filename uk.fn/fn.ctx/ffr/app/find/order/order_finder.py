"""ffr.app.find.order.OrderFinder — query service."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Optional

from ffr.dom.order.financial_order import FinancialOrder
from ffr.dom.order.order_id import OrderId
from ffr.dom.order.order_repository import OrderRepository


class OrderFinder:
    def __init__(self, orderRepository: OrderRepository) -> None:
        self.orderRepository = orderRepository

    def find(self, id: str) -> Optional["OrderFinder.OrderDto"]:
        order = self.orderRepository.findById(OrderId(id))
        if order is None:
            return None
        return OrderFinder.OrderDto.from_(order)

    @dataclass(frozen=True, slots=True)
    class OrderDto:
        id: str
        title: str
        status: str

        @staticmethod
        def from_(o: FinancialOrder) -> "OrderFinder.OrderDto":
            return OrderFinder.OrderDto(o.getId().value(), o.getTitle(), o.getStatus().name)
