"""nts.arc.layer.infra.data.helper.CharPrimitiveValueMapper."""
from __future__ import annotations

from typing import Any

from nts.arc.layer.infra.data.helper.char_type_util import CharTypeUtil


class CharPrimitiveValueMapper:
    def __init__(self, length: int = 0) -> None:
        self.length = length

    def toDb(self, value: Any) -> str:  # noqa: N802
        raw = "" if value is None else str(getattr(value, "v", None) or value)
        return CharTypeUtil.pad(raw, self.length)


    def fromDb(self, value: str | None) -> str:  # noqa: N802
        return (value or "").rstrip()

