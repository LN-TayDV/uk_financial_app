"""nts.arc.primitive.constraint.IntegerRange."""
from __future__ import annotations

from nts.arc.primitive.primitive_value_constraint_exception import PrimitiveValueConstraintException


class IntegerRange:
    def __init__(self, min: int, max: int) -> None:
        self.min = min
        self.max = max

    def validate(self, target: int, *, pv_class: type | None = None) -> None:
        if target < self.min or target > self.max:
            raise PrimitiveValueConstraintException(
                pv_class=pv_class,
                message_id="FND_E_INTEGER",
                params=[str(self.min), str(self.max)],
            )
