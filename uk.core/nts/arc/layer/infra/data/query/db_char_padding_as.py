"""nts.arc.layer.infra.data.query.DBCharPaddingAs — field padding marker (Java annotation)."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Optional, Type


@dataclass(frozen=True, slots=True)
class DBCharPaddingAs:
    """
    Marks a query/bind field that must be right-padded to a PrimitiveValue<String> width.
    Java: @DBCharPaddingAs(SomeCharPrimitive.class)
    """

    value: Type[Any]

    def primitiveType(self) -> Type[Any]:
        return self.value

    def resolveLength(self) -> Optional[int]:
        cls = self.value
        for attr in ("LENGTH", "MAX_LENGTH", "length", "maxLength"):
            if hasattr(cls, attr):
                raw = getattr(cls, attr)
                if callable(raw):
                    try:
                        raw = raw()
                    except TypeError:
                        continue
                try:
                    return int(raw)
                except (TypeError, ValueError):
                    continue
        return None

    def pad(self, text: Optional[str]) -> str:
        raw = "" if text is None else str(text)
        length = self.resolveLength()
        if length is None or length <= 0 or len(raw) >= length:
            return raw
        return raw.ljust(length)
