"""nts.arc.task.schedule.SchedulingMethod."""
from __future__ import annotations

from abc import ABC, abstractmethod


class SchedulingMethod(ABC):
    @abstractmethod
    def apply(self, scheduler, job_detail, trigger_builder):
        ...
