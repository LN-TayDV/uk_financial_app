"""nts.arc.diagnose.stopwatch.Stopwatch — real elapsed timing."""
from __future__ import annotations

import time
from enum import Enum


class TimeUnit(Enum):
    NANO_SECOND = "NANO_SECOND"
    MICRO_SECOND = "MICRO_SECOND"
    MILLI_SECOND = "MILLI_SECOND"
    SECOND = "SECOND"

    def format(self, nanos: int) -> str:
        if self is TimeUnit.MICRO_SECOND:
            return f"{nanos // 1000} micro-secs"
        if self is TimeUnit.MILLI_SECOND:
            return f"{nanos // 1_000_000} milli-secs"
        if self is TimeUnit.SECOND:
            return f"{nanos // 1_000_000_000}secs"
        return f"{nanos} nano-secs"


class Stopwatch:
    NOT_STARTED = -1

    def __init__(self, name: str, lists_lap_times: bool = False) -> None:
        self.name = name
        self.listsLapTimes = lists_lap_times
        self.lapTimes: list[int] = []
        self.numberOfStart = 0
        self.totalElapsedNanos = 0
        self._started_at = self.NOT_STARTED

    def start(self) -> None:
        self._started_at = time.perf_counter_ns()
        self.numberOfStart += 1

    def stop(self) -> None:
        if self._started_at == self.NOT_STARTED:
            return
        lap = time.perf_counter_ns() - self._started_at
        if self.listsLapTimes:
            self.lapTimes.append(lap)
        self.totalElapsedNanos += lap
        self._started_at = self.NOT_STARTED

    def reset(self) -> None:
        self.numberOfStart = 0
        self.totalElapsedNanos = 0
        self.lapTimes.clear()
        self._started_at = self.NOT_STARTED

    def elapsed(self) -> int:
        """Elapsed nanos including an in-progress lap if started."""
        total = self.totalElapsedNanos
        if self._started_at != self.NOT_STARTED:
            total += time.perf_counter_ns() - self._started_at
        return total

    def getTotalElapsedNanos(self) -> int:  # noqa: N802
        return self.totalElapsedNanos


    def getNumberOfStart(self) -> int:  # noqa: N802
        return self.numberOfStart


    def buildLog(self, time_unit: TimeUnit) -> str:  # noqa: N802
        return (
            f"[PRINT STOPWATCH] {self.name}\n"
            f"    numberOfStart: {self.numberOfStart}\n"
            f"    totalElapsedTime: {time_unit.format(self.totalElapsedNanos)}\n"
        )


    def averageOfLapTimes(self) -> int:  # noqa: N802
        if self.numberOfStart == 0:
            return 0
        return self.totalElapsedNanos // self.numberOfStart


    def maxLapTime(self) -> int:  # noqa: N802
        return max(self.lapTimes) if self.lapTimes else -1


    def minLapTime(self) -> int:  # noqa: N802
        return min(self.lapTimes) if self.lapTimes else -1


Stopwatch.TimeUnit = TimeUnit  # type: ignore[attr-defined]
