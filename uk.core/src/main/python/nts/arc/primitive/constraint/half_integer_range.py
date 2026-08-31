"""nts.arc.primitive.constraint.HalfIntegerRange."""
from __future__ import annotations

from nts.arc.primitive.primitive_value_constraint_exception import PrimitiveValueConstraintException


class HalfIntegerRange:
    def __init__(self, min_value, max_value) -> None:
        self.min_value = min_value
        self.max_value = max_value

    def validate(self, target, *, pv_class: type | None = None) -> None:
        if target < self.min_value or target > self.max_value:
            raise PrimitiveValueConstraintException(
                pv_class=pv_class,
                message_id="FND_E_HALFINTEGERRANGE",
                params=[str(self.min_value), str(self.max_value)],
            )
