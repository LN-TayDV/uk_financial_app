"""nts.arc.primitive.ComparablePrimitiveValue — Java path parity."""
from __future__ import annotations

from typing import Generic, TypeVar

from nts.arc.primitive.primitive_value_base import PrimitiveValueBase

V = TypeVar("V")
S = TypeVar("S", bound="ComparablePrimitiveValue")


class ComparablePrimitiveValue(PrimitiveValueBase[V], Generic[V]):
    def compareTo(self, other: S | V) -> int:
        other_v = other.v() if isinstance(other, PrimitiveValueBase) else other
        if self.v() < other_v:  # type: ignore[operator]
            return -1
        if self.v() > other_v:  # type: ignore[operator]
            return 1
        return 0

    def greaterThan(self, other: S | V) -> bool:
        return self.compareTo(other) > 0

    def greaterThanOrEqualTo(self, other: S | V) -> bool:
        return self.compareTo(other) >= 0

    def lessThan(self, other: S | V) -> bool:
        return self.compareTo(other) < 0

    def lessThanOrEqualTo(self, other: S | V) -> bool:
        return self.compareTo(other) <= 0

    def __lt__(self, other: object) -> bool:
        if not isinstance(other, ComparablePrimitiveValue):
            return NotImplemented
        return self.compareTo(other) < 0

    def __le__(self, other: object) -> bool:
        if not isinstance(other, ComparablePrimitiveValue):
            return NotImplemented
        return self.compareTo(other) <= 0
