"""nts.arc.time.calendar.seek.SeekByDayOfWeek."""
from __future__ import annotations

from nts.arc.time.calendar.seek.date_seek import DateSeek
from nts.arc.time.calendar.seek.seek_direction import SeekDirection


class SeekByDayOfWeek(DateSeek):
    def __init__(self, day_of_week, direction: SeekDirection = SeekDirection.NEXT) -> None:
        self.day_of_week = day_of_week
        self.direction = direction

    def next(self, base):
        return self._seek(base, SeekDirection.NEXT)

    def previous(self, base):
        return self._seek(base, SeekDirection.PREVIOUS)

    def _seek(self, base, direction: SeekDirection):
        step = 1 if direction is SeekDirection.NEXT else -1
        cur = base
        for _ in range(7):
            if hasattr(cur, "addDays"):
                cur = cur.addDays(step)
            dow = cur.dayOfWeek() if hasattr(cur, "dayOfWeek") else None
            if dow == self.day_of_week:
                return cur
            if (
                hasattr(dow, "name")
                and hasattr(self.day_of_week, "name")
                and dow.name == self.day_of_week.name
            ):
                return cur
        return base
