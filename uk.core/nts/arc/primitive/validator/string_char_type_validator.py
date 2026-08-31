"""nts.arc.primitive.validator.StringCharTypeValidator."""
from __future__ import annotations

import re

from nts.arc.primitive.constraint.char_type import CharType
from nts.arc.primitive.primitive_value_constraint_exception import PrimitiveValueConstraintException
from nts.arc.primitive.validator.primitive_value_validator import PrimitiveValueValidator


class StringCharTypeValidator(PrimitiveValueValidator):
    _PATTERNS = {
        CharType.ALPHABET: re.compile(r"^[A-Za-z]*$"),
        CharType.NUMERIC: re.compile(r"^[0-9]*$"),
        CharType.ALPHA_NUMERIC: re.compile(r"^[A-Za-z0-9]*$"),
        CharType.ANY_HALF_WIDTH: re.compile(r"^[\x20-\x7E]*$"),
    }

    def __init__(self, constraint) -> None:
        self.constraint = constraint

    def validate(self, value) -> None:
        raw = value.v() if hasattr(value, "v") else value
        text = str(raw)
        ctype = self.constraint.value if hasattr(self.constraint, "value") else self.constraint
        pat = self._PATTERNS.get(ctype)
        if pat is not None and not pat.match(text):
            raise PrimitiveValueConstraintException(
                message_id="FND_E_STRING_CHAR_TYPE",
                params=[str(ctype)],
            )
