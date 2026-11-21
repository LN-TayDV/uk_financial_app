"""nts.arc.time.calendar.DayOfWeek — Java path parity."""
from __future__ import annotations

from enum import IntEnum


class DayOfWeek(IntEnum):
    MONDAY = 1
    TUESDAY = 2
    WEDNESDAY = 3
    THURSDAY = 4
    FRIDAY = 5
    SATURDAY = 6
    SUNDAY = 7

    @classmethod
    def valueOf(cls, int_value: int) -> DayOfWeek:
        try:
            return cls(int_value)
        except ValueError as ex:
            raise RuntimeError(f"invalid value: {int_value}") from ex

    def daysTo(self, to: DayOfWeek) -> int:
        if self is to:
            return 7
        return (7 + int(to) - int(self)) % 7
