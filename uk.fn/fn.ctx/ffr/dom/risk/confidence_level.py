"""ffr.dom.risk.ConfidenceLevel — DG-04 value object (BR-R01)."""
from __future__ import annotations

from decimal import Decimal

_ALLOWED = (Decimal("0.90"), Decimal("0.95"), Decimal("0.99"))


class ConfidenceLevel:
    """VaR confidence level, constrained to {0.90, 0.95, 0.99} (BR-R01)."""

    def __init__(self, value: Decimal | str | int | float) -> None:
        self._value = Decimal(str(value))
        self.validate()

    def value(self) -> Decimal:
        return self._value

    def validate(self) -> None:
        if self._value not in _ALLOWED:
            raise ValueError(f"confidenceLevel phải thuộc {{0.90, 0.95, 0.99}}: {self._value}")

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, ConfidenceLevel):
            return NotImplemented
        return self._value == other._value

    def __hash__(self) -> int:
        return hash(self._value)

    def __repr__(self) -> str:
        return f"ConfidenceLevel({self._value})"