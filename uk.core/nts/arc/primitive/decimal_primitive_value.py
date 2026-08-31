"""nts.arc.primitive.DecimalPrimitiveValue — Java path parity."""
from __future__ import annotations

from decimal import Decimal

from nts.arc.primitive.comparable_primitive_value import ComparablePrimitiveValue


class DecimalPrimitiveValue(ComparablePrimitiveValue[Decimal]):
    def __init__(self, raw_value: Decimal | int | float | str) -> None:
        super().__init__(Decimal(str(raw_value)))
