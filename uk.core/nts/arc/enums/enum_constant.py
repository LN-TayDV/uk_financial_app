"""nts.arc.enums.EnumConstant — value/name record."""
from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class EnumConstant:
    value: int
    fieldName: str
    localizedName: str

    def __iter__(self):
        yield self.value
        yield self.fieldName
        yield self.localizedName
