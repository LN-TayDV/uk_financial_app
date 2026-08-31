"""nts.arc.time.japanese.JapaneseEras."""
from __future__ import annotations

from nts.arc.time.japanese.japanese_era_name import JapaneseEraName


class JapaneseEras:
    MEIJI = JapaneseEraName("明治", "M", 1868)
    TAISHO = JapaneseEraName("大正", "T", 1912)
    SHOWA = JapaneseEraName("昭和", "S", 1926)
    HEISEI = JapaneseEraName("平成", "H", 1989)
    REIWA = JapaneseEraName("令和", "R", 2019)

    @classmethod
    def all(cls) -> list[JapaneseEraName]:
        return [cls.MEIJI, cls.TAISHO, cls.SHOWA, cls.HEISEI, cls.REIWA]

    @classmethod
    def ofYear(cls, year: int) -> JapaneseEraName:
        eras = list(reversed(cls.all()))
        for era in eras:
            if year >= era.start_year:
                return era
        return cls.MEIJI
