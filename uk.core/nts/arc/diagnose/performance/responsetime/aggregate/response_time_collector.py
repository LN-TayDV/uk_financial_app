"""nts.arc.diagnose.performance.responsetime.aggregate.ResponseTimeCollector."""
from __future__ import annotations

from nts.arc.diagnose.performance.responsetime.aggregate.response_time import ResponseTime
from nts.arc.diagnose.performance.responsetime.aggregate.response_times import ResponseTimes


class ResponseTimeCollector:
    def __init__(self) -> None:
        self._times = ResponseTimes()

    def collect(self, response_time: ResponseTime) -> None:
        self._times.add(response_time)

    def times(self) -> ResponseTimes:
        return self._times

    def clear(self) -> None:
        self._times.clear()
