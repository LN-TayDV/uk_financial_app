"""CashFlowAmount — Java path parity."""
from __future__ import annotations

from decimal import Decimal
from typing import Self


class CashFlowAmount:
    ZERO: CashFlowAmount

    def __init__(self, raw_value: Decimal | int | float | str) -> None:
        value = Decimal(str(raw_value))
        if value < Decimal("-999999999999.99") or value > Decimal("999999999999.99"):
            raise ValueError(f"CashFlowAmount out of range: {value}")
        self._value = value

    @classmethod
    def of(cls, raw_value: Decimal | int | float | str | None) -> Self | None:
        return None if raw_value is None else cls(raw_value)

    def v(self) -> Decimal:
        return self._value

    def add(self, other: CashFlowAmount) -> CashFlowAmount:
        return CashFlowAmount(self._value + other._value)

    def subtract(self, other: CashFlowAmount) -> CashFlowAmount:
        return CashFlowAmount(self._value - other._value)

    def __eq__(self, other: object) -> bool:
        return isinstance(other, CashFlowAmount) and self._value == other._value

    def __hash__(self) -> int:
        return hash(self._value)

    def __repr__(self) -> str:
        return f"CashFlowAmount({self._value})"


CashFlowAmount.ZERO = CashFlowAmount(Decimal("0"))
