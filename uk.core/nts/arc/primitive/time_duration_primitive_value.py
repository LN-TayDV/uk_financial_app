"""nts.arc.primitive.TimeDurationPrimitiveValue."""
from __future__ import annotations

from nts.arc.primitive.integer_primitive_value import IntegerPrimitiveValue


class TimeDurationPrimitiveValue(IntegerPrimitiveValue):
    def plus(self, other: "TimeDurationPrimitiveValue") -> "TimeDurationPrimitiveValue":
        return self.__class__(self.v() + other.v())

    def minus(self, other: "TimeDurationPrimitiveValue") -> "TimeDurationPrimitiveValue":
        return self.__class__(self.v() - other.v())
