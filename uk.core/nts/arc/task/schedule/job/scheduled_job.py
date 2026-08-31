"""nts.arc.task.schedule.job.ScheduledJob."""
from __future__ import annotations

from abc import ABC, abstractmethod


class ScheduledJob(ABC):
    @abstractmethod
    def execute(self, context) -> None:
        ...
