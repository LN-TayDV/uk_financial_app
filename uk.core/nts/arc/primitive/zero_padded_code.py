"""nts.arc.primitive.ZeroPaddedCode."""
from __future__ import annotations

from nts.arc.primitive.string_primitive_value import StringPrimitiveValue


class ZeroPaddedCode(StringPrimitiveValue):
    def __init__(self, raw_value: str, length: int | None = None) -> None:
        text = str(raw_value)
        if length is not None:
            text = text.zfill(length)
        super().__init__(text)
