"""nts.arc.validate.ConstraintAnnotationLookup."""
from __future__ import annotations

from typing import Any, Optional, TypeVar

A = TypeVar("A")


class ConstraintAnnotationLookup:
    def __init__(self) -> None:
        raise TypeError("ConstraintAnnotationLookup is a utility holder")

    @staticmethod
    def find(clazz: type | None, annotation_type: type[A]) -> Optional[A]:
        if clazz is None:
            return None
        for current in clazz.__mro__:
            if current is object:
                break
            # Python: look for class attr named like annotation type
            attr = getattr(current, annotation_type.__name__, None)
            if attr is not None and isinstance(attr, annotation_type):
                return attr  # type: ignore[return-value]
            # or CONSTRAINTS dict
            constraints: Any = getattr(current, "CONSTRAINTS", None)
            if isinstance(constraints, dict):
                found = constraints.get(annotation_type) or constraints.get(annotation_type.__name__)
                if found is not None:
                    return found  # type: ignore[return-value]
        return None
