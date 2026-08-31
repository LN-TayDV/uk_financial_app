"""nts.arc.primitive.constraint.IntegerMinValue."""
from __future__ import annotations

from nts.arc.primitive.primitive_value_constraint_exception import PrimitiveValueConstraintException


class IntegerMinValue:
    def __init__(self, value: int) -> None:
        self.value = value

    def validate(self, target: int, *, pv_class: type | None = None) -> None:
        if target < self.value:
            raise PrimitiveValueConstraintException(
                pv_class=pv_class,
                message_id="FND_E_INTEGER_MIN",
                params=[str(self.value)],
            )
