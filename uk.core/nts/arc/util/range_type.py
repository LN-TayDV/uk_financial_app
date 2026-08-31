"""nts.arc.util.Range — file named range_type.py (avoids clash with util.range package)."""
from __future__ import annotations

from typing import Generic, TypeVar

T = TypeVar("T")


class Range(Generic[T]):
    def __init__(self, from_: T, to: T) -> None:
        self._from = from_
        self._to = to

    @staticmethod
    def between(from_: T, to: T) -> "Range[T]":
        return Range(from_, to)

    def min(self) -> T:
        return self._from if self._from <= self._to else self._to  # type: ignore[operator]

    def max(self) -> T:
        return self._to if self._from <= self._to else self._from  # type: ignore[operator]

    def cloneWithOtherMax(self, max_: T) -> "Range[T]":
        return Range(self.min(), max_)

    def cloneWithOtherMin(self, min_: T) -> "Range[T]":
        return Range(min_, self.max())

    def contains(self, element) -> bool:
        if isinstance(element, Range):
            return self.min() <= element.min() and element.max() <= self.max()  # type: ignore[operator]
        return self.min() <= element <= self.max()  # type: ignore[operator]

    def after(self, element) -> bool:
        if isinstance(element, Range):
            return self.min() > element.max()  # type: ignore[operator]
        return self.min() > element  # type: ignore[operator]

    def before(self, element) -> bool:
        if isinstance(element, Range):
            return self.max() < element.min()  # type: ignore[operator]
        return self.max() < element  # type: ignore[operator]

    def startedBy(self, element: T) -> bool:
        return self.min() == element

    def endedBy(self, element: T) -> bool:
        return self.max() == element

    def overlappedBy(self, otherRange: "Range[T]") -> bool:
        return not (self.before(otherRange) or self.after(otherRange))

    def __eq__(self, obj: object) -> bool:
        if obj is self:
            return True
        if not isinstance(obj, Range):
            return False
        return self.min() == obj.min() and self.max() == obj.max()

    def __hash__(self) -> int:
        return hash((self.min(), self.max()))

    def __repr__(self) -> str:
        return f"[{self.min()}..{self.max()}]"
