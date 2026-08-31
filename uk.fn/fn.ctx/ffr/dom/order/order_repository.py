"""ffr.dom.order.OrderRepository — repository port."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Optional

from ffr.dom.order.financial_order import FinancialOrder
from ffr.dom.order.order_id import OrderId


class OrderRepository(ABC):
    @abstractmethod
    def findById(self, id: OrderId) -> Optional[FinancialOrder]:
        ...

    @abstractmethod
    def save(self, order: FinancialOrder) -> None:
        ...
