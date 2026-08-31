"""nts.arc.i18n.resource.I18NResourceType."""
from __future__ import annotations

from enum import Enum


class I18NResourceType(Enum):
    MESSAGE = 0
    ITEM_NAME = 1

    @staticmethod
    def of(value: int) -> "I18NResourceType | None":
        for member in I18NResourceType:
            if member.value == value:
                return member
        return None

    def value_(self) -> int:
        return int(self.value)
