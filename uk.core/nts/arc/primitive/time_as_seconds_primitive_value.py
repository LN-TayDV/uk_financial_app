"""nts.arc.primitive.TimeAsSecondsPrimitiveValue."""
from __future__ import annotations

from nts.arc.primitive.integer_primitive_value import IntegerPrimitiveValue


class TimeAsSecondsPrimitiveValue(IntegerPrimitiveValue):
    def hourPart(self) -> int:
        return abs(self.v()) // 3600

    def minutePart(self) -> int:
        return (abs(self.v()) % 3600) // 60

    def secondPart(self) -> int:
        return abs(self.v()) % 60
