"""ffr.dom.portfolio.Weight — DG-01 value object, constrained to [0, 1]."""
from __future__ import annotations

from decimal import Decimal


class Weight:
    """Portfolio weight (fraction 0..1). BR-P02: Σ weights = 1.0 (Elton)."""

    def __init__(self, value: Decimal | str | int | float) -> None:
        self._value = Decimal(str(value))
        self.validate()

    def value(self) -> Decimal:
        return self._value

    def validate(self) -> None:
        if self._value < 0 or self._value > 1:
            raise ValueError(f"weight phải trong [0,1]: {self._value}")

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Weight):
            return NotImplemented
        return self._value == other._value

    def __hash__(self) -> int:
        return hash(self._value)

    def __repr__(self) -> str:
        return f"Weight({self._value})"