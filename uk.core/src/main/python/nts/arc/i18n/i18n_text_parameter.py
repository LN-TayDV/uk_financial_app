"""nts.arc.i18n.I18NTextParameter."""
from __future__ import annotations

from typing import Protocol, runtime_checkable


@runtime_checkable
class I18NTextParameter(Protocol):
    def getText(self) -> str: ...
