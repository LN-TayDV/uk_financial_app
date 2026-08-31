"""nts.arc.primitive.constraint.ConstraintValidator."""
from __future__ import annotations


class ConstraintValidator:
    def validate(self, value, *, pv_class: type | None = None) -> None:
        raise NotImplementedError
