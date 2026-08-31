"""nts.arc.diagnose.performance.responsetime.aggregate.AggregatePeriod."""
from __future__ import annotations

from datetime import datetime, timedelta


class AggregatePeriod:
    MINUTES_TO_AGGREGATE_PERIOD = 10

    def __init__(self, start: datetime) -> None:
        self.start = start
        self.end = start + timedelta(minutes=self.MINUTES_TO_AGGREGATE_PERIOD)

    @staticmethod
    def createFor(time: datetime) -> AggregatePeriod:  # noqa: N802
        time_in_min = time.hour * 60 + time.minute
        start = time - timedelta(
            minutes=time_in_min % AggregatePeriod.MINUTES_TO_AGGREGATE_PERIOD,
            seconds=time.second,
            microseconds=time.microsecond,
        )
        return AggregatePeriod(start)


    def getDate(self):  # noqa: N802
        return self.start.date()


    def contains(self, time: datetime) -> bool:
        return self.start <= time < self.end
