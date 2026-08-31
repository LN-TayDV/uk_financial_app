"""nts.arc.validate.PrimitiveValueValidationService — thin validation entry."""
from __future__ import annotations

from typing import Any


class PrimitiveValueValidationService:
    def __init__(self) -> None:
        raise TypeError("PrimitiveValueValidationService is a utility holder")

    @staticmethod
    def validate(pv: Any) -> None:
        if pv is None:
            return
        validate_fn = getattr(pv, "validate", None)
        if callable(validate_fn):
            validate_fn()

    @staticmethod
    def validateNoThrow(pv: Any) -> bool:
        try:
            PrimitiveValueValidationService.validate(pv)
            return True
        except Exception:
            return False
