"""nts.arc.primitive.validator.StringMaxLengthValidator."""
from __future__ import annotations

from nts.arc.primitive.validator.primitive_value_validator import PrimitiveValueValidator


class StringMaxLengthValidator(PrimitiveValueValidator):
    def __init__(self, constraint) -> None:
        self.constraint = constraint

    def validate(self, value) -> None:
        raw = value.v() if hasattr(value, "v") else value
        self.constraint.validate(str(raw))
