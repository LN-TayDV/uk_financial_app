"""nts.arc.time.clock.ClockHourMinute."""
from __future__ import annotations

from nts.arc.primitive.time_clock_primitive_value import TimeClockPrimitiveValue


class ClockHourMinute(TimeClockPrimitiveValue):
    def __init__(self, minutesFromZeroOClock: int) -> None:
        super().__init__(int(minutesFromZeroOClock))

    @classmethod
    def now(cls) -> "ClockHourMinute":
        from nts.arc.time.general_date_time import GeneralDateTime

        n = GeneralDateTime.now()
        return cls.hm(n.hours(), n.minutes())

    @classmethod
    def hm(cls, hours: int, minutes: int) -> "ClockHourMinute":
        return cls(hours * 60 + minutes)
