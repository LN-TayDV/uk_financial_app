"""nts.arc.time.DateTimeUtil — Java path parity."""
from __future__ import annotations

from datetime import date


class DateTimeUtil:
    class DayOfWeek:
        @staticmethod
        def toLegacyCalendarValue(day_of_week: int) -> int:
            """java.time DayOfWeek value (Mon=1..Sun=7) → legacy Calendar (Sun=1..Sat=7)."""
            return (day_of_week % 7) + 1

        @staticmethod
        def toLegacyCalendarValueFromDate(d: date) -> int:
            return DateTimeUtil.DayOfWeek.toLegacyCalendarValue(d.isoweekday())
