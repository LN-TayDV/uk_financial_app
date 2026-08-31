"""nts.arc.primitive.constraint.StringCharType."""
from __future__ import annotations

from nts.arc.primitive.constraint.char_type import CharType


class StringCharType:
    def __init__(self, value: CharType) -> None:
        self.value = value
