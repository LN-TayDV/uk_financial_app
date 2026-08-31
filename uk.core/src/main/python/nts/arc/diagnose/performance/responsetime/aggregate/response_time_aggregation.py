"""nts.arc.diagnose.performance.responsetime.aggregate.ResponseTimeAggregation."""
from __future__ import annotations

from dataclasses import dataclass, field

from nts.arc.diagnose.performance.responsetime.aggregate.aggregate_period import AggregatePeriod
from nts.arc.diagnose.performance.responsetime.aggregate.request_target import RequestTarget


@dataclass
class ResponseTimeAggregation:
    period: AggregatePeriod
    target: RequestTarget
    count: int = 0
    total_ms: int = 0
    max_ms: int = 0

    def add(self, milliseconds: int) -> None:
        self.count += 1
        self.total_ms += milliseconds
        self.max_ms = max(self.max_ms, milliseconds)

    def averageMs(self) -> float:  # noqa: N802
        if self.count == 0:
            return 0.0
        return self.total_ms / self.count

