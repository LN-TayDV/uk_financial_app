"""nts.arc.task.schedule.cron.CronExpressionBuilder — shell with common builders."""
from __future__ import annotations

from nts.arc.task.schedule.cron.cron_schedule import CronSchedule


class CronExpressionBuilder:
    def __init__(self) -> None:
        self._seconds = "0"
        self._minutes = "*"
        self._hours = "*"
        self._day_of_month = "?"
        self._month = "*"
        self._day_of_week = "*"

    @classmethod
    def create(cls) -> "CronExpressionBuilder":
        return cls()

    def everyMinute(self) -> "CronExpressionBuilder":
        self._minutes = "*"
        return self

    def atHourMinute(self, hour: int, minute: int) -> "CronExpressionBuilder":
        self._hours = str(hour)
        self._minutes = str(minute)
        return self

    def build(self) -> CronSchedule:
        expr = " ".join(
            [
                self._seconds,
                self._minutes,
                self._hours,
                self._day_of_month,
                self._month,
                self._day_of_week,
            ]
        )
        return CronSchedule(expr)
