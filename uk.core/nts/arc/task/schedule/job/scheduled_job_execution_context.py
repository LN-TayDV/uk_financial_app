"""nts.arc.task.schedule.job.ScheduledJobExecutionContext."""
from __future__ import annotations

from typing import Any, Optional


class ScheduledJobExecutionContext:
    def __init__(self, job_key=None, user_data=None, fire_time=None) -> None:
        self.jobKey = job_key
        self.userData = user_data
        self.fireTime = fire_time
        self.data: dict[str, Any] = {}

    def getUserData(self):
        return self.userData

    def get(self, key: str, default: Optional[Any] = None) -> Any:
        return self.data.get(key, default)

    def put(self, key: str, value: Any) -> None:
        self.data[key] = value
