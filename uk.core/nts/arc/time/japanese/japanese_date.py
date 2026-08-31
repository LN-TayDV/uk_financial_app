"""nts.arc.time.japanese.JapaneseDate."""
from __future__ import annotations

from nts.arc.time.japanese.japanese_eras import JapaneseEras


class JapaneseDate:
    def __init__(self, era, year_in_era: int, month: int, day: int) -> None:
        self.era = era
        self.year_in_era = year_in_era
        self.month = month
        self.day = day

    @classmethod
    def ofGregorian(cls, year: int, month: int, day: int) -> "JapaneseDate":
        era = JapaneseEras.ofYear(year)
        return cls(era, year - era.start_year + 1, month, day)

    def toString(self) -> str:
        return f"{self.era.name}{self.year_in_era}年{self.month}月{self.day}日"
