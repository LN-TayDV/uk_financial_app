"""nts.arc.reflection.ReflectionUtil — newInstance / invoke shell."""
from __future__ import annotations

from enum import Enum
from typing import Any, Callable

from nts.arc.reflection.decapsulation import Decapsulation
from nts.arc.reflection.field_reflection import FieldReflection
from nts.arc.reflection.method_reflection import MethodReflection


class ReflectionUtil:
    class Condition(Enum):
        ALL = "ALL"
        ANY = "ANY"

    def __init__(self) -> None:
        raise TypeError("ReflectionUtil is a static utility")

    @staticmethod
    def newInstance(target_class: type, *args: Any, **kwargs: Any) -> Any:
        return target_class(*args, **kwargs)

    @staticmethod
    def invoke(
        target_instance: Any,
        method_name: str,
        *args: Any,
        target_class: type | None = None,
        **kwargs: Any,
    ) -> Any:
        if target_class is not None and isinstance(target_instance, str):
            # Java overload invoke(Class, Object, String) — swapped call form
            return Decapsulation.invoke(method_name, target_instance, *args, **kwargs)
        return Decapsulation.invoke(target_instance, method_name, *args, **kwargs)

    @staticmethod
    def getMethod(target_class: type, method_name: str) -> Callable[..., Any]:
        return MethodReflection.getMethod(target_class, method_name)

    @staticmethod
    def getFieldValue(field_name: str, instance: Any) -> Any:
        return FieldReflection.get(field_name, instance)

    @staticmethod
    def setFieldValue(field_name: str, instance: Any, new_value: Any) -> None:
        FieldReflection.set(field_name, instance, new_value)

    @staticmethod
    def matchesAnnotationCondition(
        field: Any, condition: "ReflectionUtil.Condition", *annotation_classes: Any
    ) -> bool:
        return True

