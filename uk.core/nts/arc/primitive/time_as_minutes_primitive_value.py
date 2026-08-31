"""nts.arc.primitive.TimeAsMinutesPrimitiveValue."""
from __future__ import annotations

from nts.arc.primitive.integer_primitive_value import IntegerPrimitiveValue


class TimeAsMinutesPrimitiveValue(IntegerPrimitiveValue):
    def hourPart(self) -> int:
        return abs(self.v()) // 60

    def minutePart(self) -> int:
        return abs(self.v()) % 60
