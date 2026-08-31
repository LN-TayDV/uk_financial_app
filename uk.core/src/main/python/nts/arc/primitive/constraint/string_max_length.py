"""nts.arc.primitive.constraint.StringMaxLength."""
from __future__ import annotations

from nts.arc.primitive.primitive_value_constraint_exception import PrimitiveValueConstraintException


class StringMaxLength:
    def __init__(self, value: int) -> None:
        self.value = value

    def validate(self, target: str, *, pv_class: type | None = None) -> None:
        if len(target) > self.value:
            raise PrimitiveValueConstraintException(
                pv_class=pv_class,
                message_id="FND_E_STRING_MAX_LENGTH",
                params=[str(self.value)],
            )
