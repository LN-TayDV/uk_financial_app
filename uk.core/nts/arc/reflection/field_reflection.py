"""nts.arc.reflection.FieldReflection — attribute get/set shell."""
from __future__ import annotations

from typing import Any


class FieldReflection:
    @staticmethod
    def getField(target: type | object, field_name: str | None = None) -> Any:
        if field_name is None and isinstance(target, str):
            # getField(field_name) misuse guard
            raise TypeError("get_field requires class and name")
        if field_name is None:
            return target
        cls = target if isinstance(target, type) else type(target)
        if not hasattr(cls, field_name) and not hasattr(target, field_name):
            # still return name for getattr path
            return field_name
        return field_name

    @staticmethod
    def get(field_or_name: str, instance: Any) -> Any:
        return getattr(instance, field_or_name)

    @staticmethod
    def set(field_or_name: str, instance: Any, new_value: Any) -> None:
        setattr(instance, field_or_name, new_value)

    # Java: getField(Field, instance) / setField(Field, instance, value)
    getFieldValue = get
    setField = set
