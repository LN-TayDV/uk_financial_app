"""nts.arc.util.range.ComparableRange."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Generic, TypeVar

from nts.arc.util.range.range_duplication import RangeDuplication

T = TypeVar("T")


class ComparableRange(ABC, Generic[T]):
    @abstractmethod
    def start(self) -> T: ...

    @abstractmethod
    def end(self) -> T: ...

    def contains(self, value: T) -> bool:
        return self.start() <= value <= self.end()  # type: ignore[operator]

    def compare(self, other: "ComparableRange[T]") -> RangeDuplication:
        s1, e1 = self.start(), self.end()
        s2, e2 = other.start(), other.end()
        if s1 == s2 and e1 == e2:
            return RangeDuplication.SAME_COMPLETE
        if s1 < s2 and e1 > e2:  # type: ignore[operator]
            return RangeDuplication.BASE_CONTAINS_COMPLETE
        if s1 > s2 and e1 < e2:  # type: ignore[operator]
            return RangeDuplication.BASE_CONTAINED_COMPLETE
        if e1 < s2:  # type: ignore[operator]
            return RangeDuplication.BASE_BEFORE_COMPARED
        if s1 > e2:  # type: ignore[operator]
            return RangeDuplication.BASE_AFTER_COMPARED
        if s1 <= s2 <= e1:  # type: ignore[operator]
            return RangeDuplication.START_SANDWITCHED_BETWEEN_BASE
        return RangeDuplication.END_SANDWITCHED_BETWEEN_BASE
