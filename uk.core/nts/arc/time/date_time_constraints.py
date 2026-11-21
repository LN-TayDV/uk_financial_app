"""nts.arc.time.DateTimeConstraints — Java path parity."""
from __future__ import annotations

from typing import Generic, TypeVar

T = TypeVar("T")


class Range(Generic[T]):
    """Minimal Range used by DateTimeConstraints (nts.arc.util.Range subset)."""

    def __init__(self, minimum: T, maximum: T) -> None:
        self._min = minimum
        self._max = maximum

    @classmethod
    def between(cls, from_: T, to: T) -> Range[T]:
        return cls(from_, to)

    def min(self) -> T:
        return self._min

    def max(self) -> T:
        return self._max

    def contains(self, element: T) -> bool:
        return self._min <= element <= self._max  # type: ignore[operator]


class DateTimeConstraints:
    LIMIT_YEAR: Range[int]
    LIMIT_MONTH: Range[int]
    LIMIT_DATE: Range
    LIMIT_DATE_TIME: Range


def _initConstraints() -> None:
    from nts.arc.time.general_date import GeneralDate
    from nts.arc.time.general_date_time import GeneralDateTime

    DateTimeConstraints.LIMIT_YEAR = Range.between(1900, 9999)
    DateTimeConstraints.LIMIT_MONTH = Range.between(1, 12)
    DateTimeConstraints.LIMIT_DATE = Range.between(
        GeneralDate.ymd(1900, 1, 1),
        GeneralDate.ymd(9999, 12, 31),
    )
    DateTimeConstraints.LIMIT_DATE_TIME = Range.between(
        GeneralDateTime.ymdhms(1900, 1, 1, 0, 0, 0),
        GeneralDateTime.ymdhms(9999, 12, 31, 23, 59, 59),
    )


_initConstraints()
