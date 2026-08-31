"""nts.arc.task.schedule.produce.ProducedJobScheduler."""
from __future__ import annotations

from nts.arc.task.schedule.internal.default_job_scheduler import DefaultJobScheduler


class ProducedJobScheduler:
    def __init__(self, scheduler=None) -> None:
        self._scheduler = scheduler or DefaultJobScheduler()

    def get(self):
        return self._scheduler
