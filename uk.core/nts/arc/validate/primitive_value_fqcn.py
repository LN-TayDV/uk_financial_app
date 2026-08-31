"""nts.arc.validate.PrimitiveValueFqcn."""
from __future__ import annotations


class PrimitiveValueFqcn:
    def __init__(self) -> None:
        raise TypeError("PrimitiveValueFqcn is a utility holder")

    @staticmethod
    def isFqcn(code: str | None) -> bool:
        if code is None or not str(code).strip():
            return False
        trimmed = code.strip()
        last_dot = trimmed.rfind(".")
        if last_dot <= 0 or last_dot >= len(trimmed) - 1:
            return False
        simple = trimmed[last_dot + 1 :]
        return bool(simple) and (simple[0].isalpha() or simple[0] == "_")

    @staticmethod
    def normalize(code: str | None) -> str:
        return "" if code is None else code.strip()
