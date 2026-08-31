"""nts.arc.time.YearMonthDayTimeHolder."""
from __future__ import annotations

from abc import ABC, abstractmethod

from nts.arc.time.year_month_day_holder import YearMonthDayHolder


class YearMonthDayTimeHolder(YearMonthDayHolder, ABC):
    @abstractmethod
    def hour(self) -> int:
        ...

    @abstractmethod
    def minute(self) -> int:
        ...
