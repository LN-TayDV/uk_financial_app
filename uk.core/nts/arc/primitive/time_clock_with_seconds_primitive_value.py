"""nts.arc.primitive.TimeClockWithSecondsPrimitiveValue."""
from __future__ import annotations

from nts.arc.primitive.integer_primitive_value import IntegerPrimitiveValue


class TimeClockWithSecondsPrimitiveValue(IntegerPrimitiveValue):
    def hours(self) -> int:
        return abs(self.v()) // 3600

    def minutes(self) -> int:
        return (abs(self.v()) % 3600) // 60

    def seconds(self) -> int:
        return abs(self.v()) % 60

    def toString(self) -> str:
        sign = "-" if self.v() < 0 else ""
        return f"{sign}{self.hours()}:{self.minutes():02d}:{self.seconds():02d}"

    def __str__(self) -> str:
        return self.toString()
