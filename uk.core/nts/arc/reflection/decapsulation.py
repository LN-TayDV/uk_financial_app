"""nts.arc.reflection.Decapsulation — invoke/get/set by name shell."""
from __future__ import annotations

from typing import Any


class Decapsulation:
    def __init__(self) -> None:
        raise TypeError("Decapsulation is a static utility")

    @staticmethod
    def invoke(target_instance: Any, method_name: str, *args: Any, **kwargs: Any) -> Any:
        method = getattr(target_instance, method_name)
        return method(*args, **kwargs)

    @staticmethod
    def getField(instance: Any, field_name: str) -> Any:
        return getattr(instance, field_name)

    @staticmethod
    def setField(instance: Any, field_name: str, value: Any) -> None:
        setattr(instance, field_name, value)

