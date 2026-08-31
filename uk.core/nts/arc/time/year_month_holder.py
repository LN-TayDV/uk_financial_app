"""nts.arc.time.YearMonthHolder."""
from __future__ import annotations

from abc import ABC, abstractmethod


class YearMonthHolder(ABC):
    @abstractmethod
    def yearMonth(self):
        ...
