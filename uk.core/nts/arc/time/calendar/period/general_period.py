"""nts.arc.time.calendar.period.GeneralPeriod — Java path parity (subset)."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Callable, Generic, Iterator, TypeVar

T = TypeVar("T")
S = TypeVar("S", bound="GeneralPeriod")


class GeneralPeriod(ABC, Generic[S, T]):
    def __init__(self, start: T, end: T) -> None:
        self._start = start
        self._end = end

    def start(self) -> T:
        return self._start

    def end(self) -> T:
        return self._end

    def contains(self, target: T) -> bool:
        return self._start <= target <= self._end  # type: ignore[operator]

    def iterate(self) -> Iterator[T]:
        current = self._start
        while current <= self._end:  # type: ignore[operator]
            yield current
            current = current.nextValue(True)  # type: ignore[attr-defined]

    def forEach(self, process: Callable[[T], bool | None]) -> None:
        for current in self.iterate():
            flag = process(current)
            if flag is not None and not flag:
                break

    @abstractmethod
    def newSpan(self, start: T, end: T) -> S: ...

    def __eq__(self, other: object) -> bool:
        return (
            isinstance(other, GeneralPeriod)
            and self._start == other._start
            and self._end == other._end
        )

    def __hash__(self) -> int:
        return hash((self._start, self._end))
