"""nts.arc.task.schedule.cron.CronSchedule."""
from __future__ import annotations


class CronSchedule:
    def __init__(self, expression: str) -> None:
        self.expression = expression

    @classmethod
    def of(cls, expression: str) -> "CronSchedule":
        return cls(expression)

    def getExpression(self) -> str:
        return self.expression

    def __str__(self) -> str:
        return self.expression
