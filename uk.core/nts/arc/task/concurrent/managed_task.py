"""nts.arc.task.concurrent.ManagedTask."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Mapping


class ManagedTask(ABC):
    @abstractmethod
    def getExecutionProperties(self) -> Mapping[str, str]:
        ...
