"""nts.arc.primitive.constraint.DecimalRange."""
from __future__ import annotations

from decimal import Decimal

from nts.arc.primitive.primitive_value_constraint_exception import PrimitiveValueConstraintException


class DecimalRange:
    def __init__(self, min: Decimal | str | float, max: Decimal | str | float) -> None:
        self.min = Decimal(str(min))
        self.max = Decimal(str(max))

    def validate(self, target: Decimal, *, pv_class: type | None = None) -> None:
        if target < self.min or target > self.max:
            raise PrimitiveValueConstraintException(
                pv_class=pv_class,
                message_id="FND_E_DECIMAL",
                params=[str(self.min), str(self.max)],
            )
