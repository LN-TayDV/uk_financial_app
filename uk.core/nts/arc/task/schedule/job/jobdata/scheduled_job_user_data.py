"""nts.arc.task.schedule.job.jobdata.ScheduledJobUserData."""
from __future__ import annotations

from typing import Any, Callable


class ScheduledJobUserData:
    def __init__(self, data: dict[str, Any] | None = None) -> None:
        self.data = dict(data or {})

    def put(self, key: str, value: Any) -> "ScheduledJobUserData":
        self.data[key] = value
        return self

    def putAll(self, other: "ScheduledJobUserData" | dict[str, Any]) -> "ScheduledJobUserData":
        if isinstance(other, ScheduledJobUserData):
            self.data.update(other.data)
        else:
            self.data.update(other)
        return self

    def get(self, key: str, default: Any = None) -> Any:
        return self.data.get(key, default)

    def forEach(self, action: Callable[[str, Any], None]) -> None:
        for key, value in self.data.items():
            action(key, value)
