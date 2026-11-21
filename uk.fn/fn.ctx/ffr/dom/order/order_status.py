"""ffr.dom.order.OrderStatus — Java enum port."""
from __future__ import annotations

from enum import Enum


class OrderStatus(Enum):
    DRAFT = "DRAFT"
    SUBMITTED = "SUBMITTED"
    APPROVED = "APPROVED"

    def __str__(self) -> str:
        return self.name
