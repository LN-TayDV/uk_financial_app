"""nts.arc.time.calendar.Year — Java path parity (subset)."""
from __future__ import annotations


class Year:
    def __init__(self, raw_value: int) -> None:
        if not (1900 <= int(raw_value) <= 9999):
            raise ValueError(f"year out of range: {raw_value}")
        self._value = int(raw_value)

    def v(self) -> int:
        return self._value

    def __eq__(self, other: object) -> bool:
        return isinstance(other, Year) and self._value == other._value

    def __hash__(self) -> int:
        return hash(self._value)

    def __str__(self) -> str:
        return str(self._value)
