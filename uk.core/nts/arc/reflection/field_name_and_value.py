"""nts.arc.reflection.FieldNameAndValue — Java record port."""
from __future__ import annotations

from typing import Any


class FieldNameAndValue:
    """Pair of reflected field name and its value (Java record)."""

    def __init__(self, name: str, value: Any) -> None:
        self._name = name
        self._value = value

    def name(self) -> str:
        return self._name

    def value(self) -> Any:
        return self._value

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, FieldNameAndValue):
            return NotImplemented
        return self._name == other._name and self._value == other._value

    def __hash__(self) -> int:
        return hash((self._name, self._value))

    def __repr__(self) -> str:
        return f"FieldNameAndValue(name={self._name!r}, value={self._value!r})"
