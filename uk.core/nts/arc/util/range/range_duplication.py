"""nts.arc.util.range.RangeDuplication."""
from __future__ import annotations

from enum import Enum, auto


class RangeDuplication(Enum):
    SAME_COMPLETE = auto()
    BASE_CONTAINS_COMPLETE = auto()
    BASE_CONTAINS_SAME_START = auto()
    BASE_CONTAINS_SAME_END = auto()
    BASE_CONTAINED_COMPLETE = auto()
    BASE_CONTAINED_SAME_START = auto()
    BASE_CONTAINED_SAME_END = auto()
    CONTINUOUS_AFTER_BASE = auto()
    CONTINUOUS_BEFORE_BASE = auto()
    BASE_BEFORE_COMPARED = auto()
    BASE_AFTER_COMPARED = auto()
    START_SANDWITCHED_BETWEEN_BASE = auto()
    END_SANDWITCHED_BETWEEN_BASE = auto()

    def isDuplicated(self) -> bool:
        return self not in (
            RangeDuplication.BASE_BEFORE_COMPARED,
            RangeDuplication.BASE_AFTER_COMPARED,
        )

    def isContinuous(self) -> bool:
        return self in (
            RangeDuplication.CONTINUOUS_AFTER_BASE,
            RangeDuplication.CONTINUOUS_BEFORE_BASE,
        )

    def isFullyIncluding(self) -> bool:
        return self in (
            RangeDuplication.SAME_COMPLETE,
            RangeDuplication.BASE_CONTAINS_COMPLETE,
            RangeDuplication.BASE_CONTAINS_SAME_START,
            RangeDuplication.BASE_CONTAINS_SAME_END,
        )

    def isFullyIncluded(self) -> bool:
        return self in (
            RangeDuplication.SAME_COMPLETE,
            RangeDuplication.BASE_CONTAINED_COMPLETE,
            RangeDuplication.BASE_CONTAINED_SAME_START,
            RangeDuplication.BASE_CONTAINED_SAME_END,
        )
