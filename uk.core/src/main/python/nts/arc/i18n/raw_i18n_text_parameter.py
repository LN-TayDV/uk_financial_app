"""nts.arc.i18n.RawI18NTextParameter."""
from __future__ import annotations

from typing import Any


class RawI18NTextParameter:
    def __init__(self, value: Any) -> None:
        self.value = value

    def getText(self) -> str:
        return str(self.value)
