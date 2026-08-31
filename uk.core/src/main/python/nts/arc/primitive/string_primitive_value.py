"""nts.arc.primitive.StringPrimitiveValue — Java path parity."""
from __future__ import annotations

from typing import Callable

from nts.arc.primitive.comparable_primitive_value import ComparablePrimitiveValue


class StringPrimitiveValue(ComparablePrimitiveValue[str]):
    def __init__(
        self,
        raw_value: str | None,
        reviser: Callable[[list], str] | None = None,
    ) -> None:
        if reviser is not None:
            super().__init__(raw_value if raw_value is not None else "", reviser)
        else:
            super().__init__("" if raw_value is None else raw_value)
