"""nts.arc.time.calendar.period.DatePeriod — Java path parity (subset)."""
from __future__ import annotations

from nts.arc.time.calendar.period.general_period import GeneralPeriod
from nts.arc.time.general_date import GeneralDate


class DatePeriod(GeneralPeriod["DatePeriod", GeneralDate]):
    def __init__(self, start: GeneralDate, end: GeneralDate) -> None:
        super().__init__(start, end)

    @classmethod
    def oneDay(cls, d: GeneralDate) -> DatePeriod:
        return cls(d, d)

    @classmethod

    def newSpan(self, start: GeneralDate, end: GeneralDate) -> DatePeriod:
        return DatePeriod(start, end)
