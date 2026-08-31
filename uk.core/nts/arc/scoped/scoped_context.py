"""nts.arc.scoped.ScopedContext — key/value bag for request/session scope."""
from __future__ import annotations

from copy import deepcopy
from typing import Any


class ScopedContext:
    def __init__(self, items: dict[str, Any] | None = None) -> None:
        self.items: dict[str, Any] = dict(items or {})

    @staticmethod
    def restore(source: dict[str, Any]) -> ScopedContext:
        instance = ScopedContext()
        instance._putAll(source)
        return instance

    def put(self, key: str, value: Any) -> None:
        self.items[key] = value

    def get(self, key: str) -> Any:
        return self.items.get(key)

    def isEmpty(self) -> bool:
        return not self.items

    def clone(self) -> ScopedContext:  # noqa: A003
        cloned = ScopedContext()
        for k, v in self.items.items():
            deep_clone = getattr(v, "deep_clone", None) or getattr(v, "deepClone", None)
            cloned.items[k] = deepClone() if callable(deep_clone) else deepcopy(v)
        return cloned

    def clonedFrom(self, source: ScopedContext) -> None:
        self.items = source.clone().items

    def _putAll(self, source: dict[str, Any]) -> None:
        for k, v in source.items():
            self.items[k] = v
