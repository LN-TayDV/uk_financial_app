"""nts.arc.primitive.constraint.TimeMaxValue."""
from __future__ import annotations

from nts.arc.primitive.primitive_value_constraint_exception import PrimitiveValueConstraintException


class TimeMaxValue:
    def __init__(self, value) -> None:
        self.value = value

    def validate(self, target, *, pv_class: type | None = None) -> None:
        if target > self.value:
            raise PrimitiveValueConstraintException(
                pv_class=pv_class,
                message_id="FND_E_TIMEMAXVALUE",
                params=[str(self.value)],
            )
