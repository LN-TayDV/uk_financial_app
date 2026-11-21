"""nts.arc.time.YearMonth — Java path parity."""
from __future__ import annotations

from typing import Self

from nts.arc.primitive.integer_primitive_value import IntegerPrimitiveValue
from nts.arc.time.general_date import GeneralDate


class YearMonth(IntegerPrimitiveValue):
    """Year-month as ``yyyyMM`` integer primitive — Java ``nts.arc.time.YearMonth``."""

    def __init__(self, raw_value: int) -> None:
        super().__init__(raw_value)

    @classmethod
    def of(cls, year_or_ym: int, month: int | None = None) -> Self:
        if month is None:
            return cls(year_or_ym)
        return cls(year_or_ym * 100 + month)

    def year(self) -> int:
        return self.v() // 100

    def month(self) -> int:
        return self.v() % 100

    def lastDateInMonth(self) -> int:
        return GeneralDate.ymd(self.year(), self.month(), 1).lastDateInMonth()

    def firstGeneralDate(self) -> GeneralDate:
        return GeneralDate.ymd(self.year(), self.month(), 1)

    def lastGeneralDate(self) -> GeneralDate:
        return GeneralDate.ymd(self.year(), self.month(), self.lastDateInMonth())

    def addYears(self, years_to_add: int) -> YearMonth:
        return GeneralDate.ymd(self.year(), self.month(), 1).addYears(years_to_add).yearMonth()

    def addMonths(self, months_to_add: int) -> YearMonth:
        return GeneralDate.ymd(self.year(), self.month(), 1).addMonths(months_to_add).yearMonth()

    def plusMonths(self, months_to_add: int) -> YearMonth:
        return self.addMonths(months_to_add)

    def nextYear(self) -> YearMonth:
        return self.addYears(1)

    def previousYear(self) -> YearMonth:
        return self.addYears(-1)

    def nextMonth(self) -> YearMonth:
        return self.addMonths(1)

    def previousMonth(self) -> YearMonth:
        return self.addMonths(-1)

    def validate(self) -> None:
        from nts.arc.time.date_time_constraints import DateTimeConstraints

        valid = DateTimeConstraints.LIMIT_YEAR.contains(self.year()) and DateTimeConstraints.LIMIT_MONTH.contains(
            self.month()
        )
        if not valid:
            raise RuntimeError(f"'{self.v()}' is invalid as YearMonth")

    def nextValue(self, is_increment: bool) -> YearMonth:
        return self.addMonths(1 if is_increment else -1)

    def increase(self) -> YearMonth:
        return self.nextValue(True)

    def format(self, pattern: str = "%Y-%m") -> str:
        if pattern in ("yyyyMM",):
            return f"{self.v():06d}"
        if pattern in ("yyyy-MM", "ISO", "iso"):
            return f"{self.year():04d}-{self.month():02d}"
        return f"{self.year():04d}-{self.month():02d}"

    @classmethod
    def parse(cls, text: str) -> Self:
        cleaned = text.strip().replace("-", "").replace("/", "")
        if len(cleaned) == 6 and cleaned.isdigit():
            return cls.of(int(cleaned))
        parts = text.replace("/", "-").split("-")
        if len(parts) >= 2:
            return cls.of(int(parts[0]), int(parts[1]))
        raise ValueError(f"invalid YearMonth: {text}")
