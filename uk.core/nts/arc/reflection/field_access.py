"""nts.arc.reflection.FieldAccess — direct attribute access shell."""
from __future__ import annotations

from typing import Any

from nts.arc.reflection.arc_field_handles import ArcFieldHandles


class FieldAccess:
    @staticmethod
    def read(field_name: str, instance: Any) -> Any:
        return ArcFieldHandles.get(field_name, instance)

    @staticmethod
    def write(field_name: str, instance: Any, new_value: Any) -> None:
        ArcFieldHandles.set(field_name, instance, new_value)

    @staticmethod
    def readDirect(field_name: str, instance: Any) -> Any:
        return getattr(instance, field_name)

    @staticmethod
    def writeDirect(field_name: str, instance: Any, new_value: Any) -> None:
        setattr(instance, field_name, new_value)

