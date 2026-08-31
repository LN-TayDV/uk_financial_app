"""nts.arc.validate.ValidationFieldCache."""
from __future__ import annotations

from typing import Any


class ValidationFieldCache:
    _CACHE: dict[type, list[str]] = {}

    def __init__(self) -> None:
        raise TypeError("ValidationFieldCache is a utility holder")

    @classmethod
    def fieldsFor(cls, clazz: type) -> list[str]:
        if clazz not in cls._CACHE:
            names: list[str] = []
            for base in reversed(clazz.__mro__):
                if base is object:
                    continue
                for name in getattr(base, "__annotations__", {}):
                    if not name.startswith("_") and name not in names:
                        names.append(name)
            cls._CACHE[clazz] = names
        return cls._CACHE[clazz]

    @classmethod
    def clear(cls) -> None:
        cls._CACHE.clear()
