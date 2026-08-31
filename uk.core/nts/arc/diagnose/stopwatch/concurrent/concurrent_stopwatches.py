"""nts.arc.diagnose.stopwatch.concurrent.ConcurrentStopwatches."""
from __future__ import annotations

from nts.arc.diagnose.stopwatch.concurrent.concurrent_stopwatch import ConcurrentStopwatch
from nts.arc.diagnose.stopwatch.stopwatch import TimeUnit


class ConcurrentStopwatches:
    def __init__(self) -> None:
        self._by_name: dict[str, ConcurrentStopwatch] = {}

    def get(self, name: str) -> ConcurrentStopwatch:
        if name not in self._by_name:
            self._by_name[name] = ConcurrentStopwatch(name)
        return self._by_name[name]

    def reset(self) -> None:
        for sw in self._by_name.values():
            sw.reset()

    def buildLog(self, time_unit: TimeUnit = TimeUnit.MILLI_SECOND) -> str:  # noqa: N802
        return "\n".join(sw.buildLog(time_unit) for sw in self._by_name.values())

