"""nts.arc.time.YearMonthDayHolder."""
from __future__ import annotations

from abc import ABC, abstractmethod

from nts.arc.time.year_month_holder import YearMonthHolder


class YearMonthDayHolder(YearMonthHolder, ABC):
    @abstractmethod
    def day(self) -> int:
        ...
