"""nts.arc.diagnose.stopwatch.concurrent.ConcurrentStopwatch."""
from __future__ import annotations

import threading

from nts.arc.diagnose.stopwatch.stopwatch import Stopwatch, TimeUnit


class ConcurrentStopwatch:
    def __init__(self, name: str) -> None:
        self.name = name
        self._stopwatches_by_threads: dict[int, Stopwatch] = {}
        self._lock = threading.RLock()

    def start(self) -> None:
        key = threading.get_ident()
        with self._lock:
            sw = self._stopwatches_by_threads.get(key)
            if sw is None:
                sw = Stopwatch(self.name, False)
                self._stopwatches_by_threads[key] = sw
            sw.start()

    def stop(self) -> None:
        key = threading.get_ident()
        with self._lock:
            sw = self._stopwatches_by_threads.get(key)
            if sw is None:
                return
            sw.stop()

    def reset(self) -> None:
        with self._lock:
            for sw in self._stopwatches_by_threads.values():
                sw.reset()

    def aggregateNumberOfStart(self) -> int:  # noqa: N802
        with self._lock:
            return sum(sw.numberOfStart for sw in self._stopwatches_by_threads.values())


    def aggregateTotalElapsedNanos(self) -> int:  # noqa: N802
        with self._lock:
            return sum(sw.totalElapsedNanos for sw in self._stopwatches_by_threads.values())


    def buildLog(self, time_unit: TimeUnit) -> str:  # noqa: N802
        return (
            f"[PRINT STOPWATCH] {self.name}\n"
            f"    numberOfStart: {self.aggregateNumberOfStart()}\n"
            f"    totalElapsedTime: {time_unit.format(self.aggregateTotalElapsedNanos())}\n"
        )

