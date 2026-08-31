"""nts.arc.primitive.HalfIntegerPrimitiveValue."""
from __future__ import annotations

from nts.arc.primitive.decimal_primitive_value import DecimalPrimitiveValue


class HalfIntegerPrimitiveValue(DecimalPrimitiveValue):
    def __init__(self, raw_value) -> None:
        v = float(raw_value)
        # half-integer: n or n.5
        if abs(v * 2 - round(v * 2)) > 1e-9:
            raise ValueError(f"Not a half-integer: {raw_value}")
        super().__init__(v)
