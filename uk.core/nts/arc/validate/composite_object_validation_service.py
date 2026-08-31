"""nts.arc.validate.CompositeObjectValidationService."""
from __future__ import annotations

from typing import Any

from nts.arc.primitive import PrimitiveValueBase
from nts.arc.validate.primitive_value_validation_service import PrimitiveValueValidationService
from nts.arc.validate.validation_field_cache import ValidationFieldCache


class CompositeObjectValidationService:
    def __init__(self) -> None:
        raise TypeError("CompositeObjectValidationService is a utility holder")

    @staticmethod
    def validate(obj: Any) -> None:
        if obj is None:
            return
        for field_name in ValidationFieldCache.fieldsFor(type(obj)):
            value = getattr(obj, field_name, None)
            CompositeObjectValidationService._validateValue(value)

    @staticmethod
    def _validateValue(value: Any) -> None:
        if value is None:
            return
        if isinstance(value, PrimitiveValueBase):
            PrimitiveValueValidationService.validate(value)
            return
        validate_fn = getattr(value, "validate", None)
        if callable(validate_fn) and not isinstance(value, (str, bytes, int, float, bool)):
            validate_fn()
            return
        if isinstance(value, (list, tuple, set)):
            for item in value:
                CompositeObjectValidationService._validateValue(item)
            return
        if isinstance(value, dict):
            for item in value.values():
                CompositeObjectValidationService._validateValue(item)
