"""nts.arc.primitive.validator.HalfIntegerRangeValidator."""
from __future__ import annotations

from nts.arc.primitive.validator.primitive_value_validator import PrimitiveValueValidator


class HalfIntegerRangeValidator(PrimitiveValueValidator):
    def __init__(self, constraint) -> None:
        self.constraint = constraint

    def validate(self, value) -> None:
        raw = value.v() if hasattr(value, "v") else value
        self.constraint.validate(float(raw))
