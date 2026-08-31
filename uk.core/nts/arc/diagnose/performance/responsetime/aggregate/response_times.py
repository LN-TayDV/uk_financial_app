"""nts.arc.diagnose.performance.responsetime.aggregate.ResponseTimes."""
from __future__ import annotations

from nts.arc.diagnose.performance.responsetime.aggregate.response_time import ResponseTime


class ResponseTimes:
    def __init__(self) -> None:
        self._items: list[ResponseTime] = []

    def add(self, response_time: ResponseTime) -> None:
        self._items.append(response_time)

    def all(self) -> list[ResponseTime]:
        return list(self._items)

    def clear(self) -> None:
        self._items.clear()

    def averageMilliseconds(self) -> float:  # noqa: N802
        if not self._items:
            return 0.0
        return sum(rt.milliseconds() for rt in self._items) / len(self._items)

