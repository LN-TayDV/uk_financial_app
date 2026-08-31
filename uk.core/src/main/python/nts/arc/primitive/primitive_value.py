"""nts.arc.primitive.PrimitiveValue — Java path parity."""
from __future__ import annotations

from typing import Protocol, TypeVar

V = TypeVar("V")


class PrimitiveValue(Protocol[V]):
    def v(self) -> V: ...

    def validate(self) -> None: ...
