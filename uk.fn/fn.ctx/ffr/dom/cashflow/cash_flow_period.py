"""CashFlowPeriod — Java path parity."""
from __future__ import annotations

import re

_FORMAT = re.compile(r"^\d{4}/(0[1-9]|1[0-2])$")


class CashFlowPeriod:
    def __init__(self, raw_value: str | None) -> None:
        self._value = "" if raw_value is None else str(raw_value)
        self.validate()

    def v(self) -> str:
        return self._value

    def value(self) -> str:
        return self._value

    def validate(self) -> None:
        if not _FORMAT.match(self._value):
            raise ValueError(f"period phải dạng yyyy/MM: {self._value}")

    def __eq__(self, other: object) -> bool:
        return isinstance(other, CashFlowPeriod) and self._value == other._value

    def __hash__(self) -> int:
        return hash(self._value)

    def __repr__(self) -> str:
        return f"CashFlowPeriod({self._value!r})"
