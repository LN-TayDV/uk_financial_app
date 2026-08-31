"""nts.arc.primitive.constraint.DecimalMantissaMaxLength."""
from __future__ import annotations

from nts.arc.primitive.primitive_value_constraint_exception import PrimitiveValueConstraintException


class DecimalMantissaMaxLength:
    def __init__(self, value: int) -> None:
        self.value = value

    def validate(self, target, *, pv_class: type | None = None) -> None:
        text = format(float(target), "f").rstrip("0").rstrip(".")
        if "." in text:
            mantissa = text.split(".", 1)[1]
        else:
            mantissa = ""
        if len(mantissa) > self.value:
            raise PrimitiveValueConstraintException(
                pv_class=pv_class,
                message_id="FND_E_DECIMAL_MANTISSA_MAX",
                params=[str(self.value)],
            )
