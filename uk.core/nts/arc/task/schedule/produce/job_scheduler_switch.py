"""nts.arc.task.schedule.produce.JobSchedulerSwitch."""
from __future__ import annotations

from abc import ABC, abstractmethod


class JobSchedulerSwitch(ABC):
    @abstractmethod
    def get(self):
        ...
