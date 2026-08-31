"""nts.arc.primitive.IntegerPrimitiveValue — Java path parity."""
from __future__ import annotations

from nts.arc.primitive.comparable_primitive_value import ComparablePrimitiveValue


class IntegerPrimitiveValue(ComparablePrimitiveValue[int]):
    def __init__(self, raw_value: int) -> None:
        super().__init__(int(raw_value))
