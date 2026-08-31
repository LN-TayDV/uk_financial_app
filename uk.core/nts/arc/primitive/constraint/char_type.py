"""nts.arc.primitive.constraint.CharType."""
from __future__ import annotations

from enum import Enum


class CharType(Enum):
    ANY_HALF_WIDTH = "ANY_HALF_WIDTH"
    ALPHABET = "ALPHABET"
    NUMERIC = "NUMERIC"
    ALPHA_NUMERIC = "ALPHA_NUMERIC"
    HIRAGANA = "HIRAGANA"
    KATAKANA = "KATAKANA"
    KANA = "KANA"
