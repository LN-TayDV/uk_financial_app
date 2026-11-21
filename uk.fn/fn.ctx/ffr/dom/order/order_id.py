"""ffr.dom.order.OrderId — Java record port."""
from __future__ import annotations


class OrderId:
    def __init__(self, value: str) -> None:
        if value is None or not str(value).strip():
            raise ValueError("orderId")
        self._value = str(value)

    def value(self) -> str:
        return self._value

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, OrderId):
            return NotImplemented
        return self._value == other._value

    def __hash__(self) -> int:
        return hash(self._value)

    def __repr__(self) -> str:
        return f"OrderId({self._value!r})"
