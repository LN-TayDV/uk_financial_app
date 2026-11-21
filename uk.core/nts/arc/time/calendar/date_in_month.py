"""nts.arc.time.calendar.DateInMonth — Java path parity."""
from __future__ import annotations

from dataclasses import dataclass

from nts.arc.time.general_date import GeneralDate
from nts.arc.time.year_month import YearMonth


@dataclass(frozen=True, slots=True)
class DateInMonth:
    day: int
    is_last_day: bool = False

    @classmethod
    def of(cls, day: int) -> DateInMonth:
        return cls(day=day, is_last_day=False)

    @classmethod
    def lastDay(cls) -> DateInMonth:
        return cls(day=0, is_last_day=True)

    def isLastDay(self) -> bool:
        return self.is_last_day

    def dateOf(self, year_month: YearMonth) -> GeneralDate:
        if self.is_last_day:
            return year_month.lastGeneralDate()
        actual_day = min(year_month.lastDateInMonth(), self.day)
        return GeneralDate.ymd(year_month.year(), year_month.month(), actual_day)

    def justBefore(self, target_date: GeneralDate) -> GeneralDate:
        actual_date = self.dateOf(target_date.yearMonth())
        if actual_date.before(target_date):
            return actual_date
        return actual_date.addMonths(-1)

    def before(self, target_date: GeneralDate) -> GeneralDate:
        actual_date = self.dateOf(target_date.yearMonth())
        if actual_date.day() == target_date.day():
            return target_date
        return self.justBefore(target_date)

    def justAfter(self, target_date: GeneralDate) -> GeneralDate:
        actual_date = self.dateOf(target_date.yearMonth())
        if target_date.day() < actual_date.day():
            return actual_date
        return actual_date.addMonths(1)

    def after(self, target_date: GeneralDate) -> GeneralDate:
        actual_date = self.dateOf(target_date.yearMonth())
        if actual_date.day() == target_date.day():
            return target_date
        return self.justAfter(target_date)
