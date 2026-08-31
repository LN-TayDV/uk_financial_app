"""nts.arc.reflection.ArcFieldHandles — getattr/setattr shell."""
from __future__ import annotations

from typing import Any


class ArcFieldHandles:
    @staticmethod
    def get(field_name: str, instance: Any) -> Any:
        return getattr(instance, field_name)

    @staticmethod
    def set(field_name: str, instance: Any, new_value: Any) -> None:
        setattr(instance, field_name, new_value)
