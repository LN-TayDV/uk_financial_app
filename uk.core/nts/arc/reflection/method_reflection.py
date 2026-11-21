"""nts.arc.reflection.MethodReflection — method lookup shell."""
from __future__ import annotations

from typing import Any, Callable


class MethodReflection:
    @staticmethod
    def getMethod(target_class: type, method_name: str) -> Callable[..., Any]:
        method = getattr(target_class, method_name, None)
        if method is None or not callable(method):
            raise AttributeError(f"method not found: {method_name} of {target_class}")
        return method

