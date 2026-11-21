"""Quarter — Java path parity."""
from __future__ import annotations

from typing import Self

from nts.arc.time.general_date import GeneralDate


class Quarter:
    def __init__(self, raw_value: int) -> None:
        self._value = int(raw_value)

    @classmethod
    def of(cls, year: int, quarter_number: int) -> Self:
        if quarter_number < 1 or quarter_number > 4:
            raise ValueError(f"quarterNumber phải trong 1-4: {quarter_number}")
        return cls(year * 10 + quarter_number)

    @classmethod
    def ofMonth(cls, year: int, month: int) -> Self:
        return cls.of(year, (month - 1) // 3 + 1)

    def v(self) -> int:
        return self._value

    def year(self) -> int:
        return self._value // 10

    def quarterNumber(self) -> int:
        return self._value % 10

    def firstMonth(self) -> int:
        return (self.quarterNumber() - 1) * 3 + 1

    def lastMonth(self) -> int:
        return (self.quarterNumber() - 1) * 3 + 3

    def firstGeneralDate(self) -> GeneralDate:
        return GeneralDate.ymd(self.year(), self.firstMonth(), 1)

    def lastGeneralDate(self) -> GeneralDate:
        last_month = self.lastMonth()
        last_day = GeneralDate.ymd(self.year(), last_month, 1).lastDateInMonth()
        return GeneralDate.ymd(self.year(), last_month, last_day)

    def nextQuarter(self) -> Quarter:
        if self.quarterNumber() == 4:
            return Quarter.of(self.year() + 1, 1)
        return Quarter.of(self.year(), self.quarterNumber() + 1)

    def previousQuarter(self) -> Quarter:
        if self.quarterNumber() == 1:
            return Quarter.of(self.year() - 1, 4)
        return Quarter.of(self.year(), self.quarterNumber() - 1)

    def label(self) -> str:
        return f"{self.year()}-Q{self.quarterNumber()}"

    def __eq__(self, other: object) -> bool:
        return isinstance(other, Quarter) and self._value == other._value

    def __hash__(self) -> int:
        return hash(self._value)
