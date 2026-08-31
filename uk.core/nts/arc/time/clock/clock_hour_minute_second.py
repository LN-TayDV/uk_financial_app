"""nts.arc.time.clock.ClockHourMinuteSecond."""
from __future__ import annotations

from nts.arc.primitive.time_clock_with_seconds_primitive_value import (
    TimeClockWithSecondsPrimitiveValue,
)


class ClockHourMinuteSecond(TimeClockWithSecondsPrimitiveValue):
    def __init__(self, secondsFromZeroOClock: int) -> None:
        super().__init__(int(secondsFromZeroOClock))

    @classmethod
    def now(cls) -> "ClockHourMinuteSecond":
        from nts.arc.time.general_date_time import GeneralDateTime

        n = GeneralDateTime.now()
        return cls.hms(n.hours(), n.minutes(), n.seconds())

    @classmethod
    def hms(cls, hours: int, minutes: int, seconds: int) -> "ClockHourMinuteSecond":
        return cls(hours * 3600 + minutes * 60 + seconds)
