"""nts.arc.i18n.format.DateTimeTranscoder — date/time format helpers."""
from __future__ import annotations

import re
from abc import ABC, abstractmethod
from datetime import date, datetime
from typing import Callable

from nts.arc.i18n.format.date_time_format_def import DateTimeFormatDef
from nts.arc.i18n.format.illegal_date_time_format_exception import IllegalDateTimeFormatException

_SLASH = re.compile(r"/")
_HYPHEN = "-"


class DateTimeTranscoder(ABC):
    DEFAULT_LOCALE = "ja"

    def shortYmdPattern(self) -> re.Pattern[str]:
        return re.compile(r"\d{4}(/|-)\d{1,2}(/|-)\d{1,2}")

    def shortYmPattern(self) -> re.Pattern[str]:
        return re.compile(r"\d{4}(/|-)\d{1,2}")

    def shortMdPattern(self) -> re.Pattern[str]:
        return re.compile(r"\d{1,2}(/|-)\d{1,2}")

    def longYmdPattern(self) -> re.Pattern[str]:
        return re.compile(r"\d{4}年\d{1,2}月\d{1,2}日")

    def timeShortHmPattern(self) -> re.Pattern[str]:
        return re.compile(r"\d+:\d{2}")

    def timeShortHmsPattern(self) -> re.Pattern[str]:
        return re.compile(r"\d+:\d{2}:\d{2}")

    def fullDateTimeShortPattern(self) -> re.Pattern[str]:
        return re.compile(r"\d{4}(/|-)\d{1,2}(/|-)\d{1,2} \d+:\d{2}:\d{2}")

    def shortYmd(self, date_str: str) -> str:
        d = self._dateOf(date_str)
        if not self.shortYmdPattern().fullmatch(d):
            raise IllegalDateTimeFormatException()
        return d.replace("-", "/")

    def shortYm(self, date_str: str) -> str:
        d = self._dateOf(date_str)
        if self.shortYmPattern().fullmatch(d):
            return d.replace("-", "/")
        parsed = self._parseYmd(d)
        return f"{parsed.year}/{parsed.month}"

    def shortMd(self, date_str: str) -> str:
        d = self._dateOf(date_str)
        if self.shortMdPattern().fullmatch(d):
            return d.replace("-", "/")
        parsed = self._parseYmd(d)
        return f"{parsed.month}/{parsed.day}"

    def longYmd(self, date_str: str) -> str:
        d = self._dateOf(date_str)
        if self.longYmdPattern().fullmatch(d):
            return d
        parsed = self._parseYmd(d)
        return f"{parsed.year}年{parsed.month}月{parsed.day}日"

    def timeShortHm(self, time_str: str) -> str:
        t = self._timeOf(time_str)
        if self.timeShortHmPattern().fullmatch(t):
            return t
        if self.timeShortHmsPattern().fullmatch(t):
            return t[: t.rfind(":")]
        raise IllegalDateTimeFormatException()

    def timeShortHms(self, time_str: str) -> str:
        t = self._timeOf(time_str)
        if self.timeShortHmsPattern().fullmatch(t):
            return t
        raise IllegalDateTimeFormatException()

    def clockShortHm(self, time_str: str) -> str:
        return self.timeShortHm(time_str)

    def fullDateTimeShort(self, date_time: str) -> str:
        if self.fullDateTimeShortPattern().fullmatch(date_time):
            return date_time.replace("-", "/")
        raise IllegalDateTimeFormatException()

    def format(self, format_key: str, value: str) -> str:
        formatters = self.create()
        fn = formatters.get(format_key)
        if fn is None:
            raise IllegalDateTimeFormatException(f"Unknown format: {format_key}")
        return fn(value)

    def createFormatterMap(
        self, transcoder: "DateTimeTranscoder"
    ) -> dict[str, Callable[[str], str]]:
        return {
            DateTimeFormatDef.SHORT_YMD: transcoder.shortYmd,
            DateTimeFormatDef.SHORT_YM: transcoder.shortYm,
            DateTimeFormatDef.SHORT_MD: transcoder.shortMd,
            DateTimeFormatDef.LONG_YMD: transcoder.longYmd,
            DateTimeFormatDef.TIME_SHORT_HM: transcoder.timeShortHm,
            DateTimeFormatDef.TIME_SHORT_HMS: transcoder.timeShortHms,
            DateTimeFormatDef.CLOCK_SHORT_HM: transcoder.clockShortHm,
            DateTimeFormatDef.DATETIME_SHORT_YMDHMS: transcoder.fullDateTimeShort,
        }

    @abstractmethod
    def create(self) -> dict[str, Callable[[str], str]]: ...

    def _dateOf(self, date_time: str) -> str:
        if self.fullDateTimeShortPattern().fullmatch(date_time):
            return date_time[: date_time.index(" ")]
        return date_time

    def _timeOf(self, date_time: str) -> str:
        if self.fullDateTimeShortPattern().fullmatch(date_time):
            return date_time[date_time.index(" ") + 1 :]
        return date_time

    def _parseYmd(self, date_str: str) -> date:
        normalized = _SLASH.sub(_HYPHEN, date_str)
        for fmt in ("%Y-%m-%d", "%Y-%m-%d", "%Y-%-m-%-d"):
            try:
                return datetime.strptime(normalized, "%Y-%m-%d").date()
            except ValueError:
                pass
        parts = normalized.split("-")
        if len(parts) != 3:
            raise IllegalDateTimeFormatException()
        try:
            return date(int(parts[0]), int(parts[1]), int(parts[2]))
        except ValueError as ex:
            raise IllegalDateTimeFormatException(ex) from ex
