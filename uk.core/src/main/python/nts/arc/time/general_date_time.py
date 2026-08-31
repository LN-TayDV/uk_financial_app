"""nts.arc.time.GeneralDateTime — Java path parity (subset used by uk.be)."""
from __future__ import annotations

from datetime import datetime, timedelta
from typing import Self

_JAVA_TO_PYTHON = {
    "yyyy": "%Y",
    "MM": "%m",
    "dd": "%d",
    "HH": "%H",
    "mm": "%M",
    "ss": "%S",
}


def _toStrftime(pattern: str) -> str:
    out = pattern
    for java, py in _JAVA_TO_PYTHON.items():
        out = out.replace(java, py)
    return out


class _LocalDateTimeAccessor:
    """Java overload: factory on class, getter on instance."""

    def __get__(self, obj: GeneralDateTime | None, objtype: type | None = None):
        if obj is None:

            def factory(value: datetime) -> GeneralDateTime:
                assert objtype is not None
                return objtype(value)

            return factory
        return lambda: obj._value


class GeneralDateTime:
    FAKED_NOW: GeneralDateTime | None = None

    __slots__ = ("_value",)

    def __init__(self, value: datetime) -> None:
        if value.tzinfo is not None:
            value = value.replace(tzinfo=None)
        self._value = value

    localDateTime = _LocalDateTimeAccessor()  # noqa: N815

    @classmethod
    def ymdhms(
        cls,
        year: int,
        month: int,
        day_of_month: int,
        hour: int,
        minute: int,
        second: int,
    ) -> Self:
        return cls(datetime(year, month, day_of_month, hour, minute, second))

    @classmethod
    def now(cls) -> Self:
        if cls.FAKED_NOW is not None:
            return cls.FAKED_NOW  # type: ignore[return-value]
        return cls(datetime.now())

    @classmethod
    def parse(cls, text: str, pattern: str = "ISO") -> Self:
        if pattern == "ISO":
            cleaned = text.replace("Z", "+00:00") if text.endswith("Z") else text
            dt = datetime.fromisoformat(cleaned)
            if dt.tzinfo is not None:
                dt = dt.replace(tzinfo=None)
            return cls(dt)
        return cls(datetime.strptime(text, _toStrftime(pattern)))

    fromString = parse  # noqa: N815

    def toLocalDateTime(self) -> datetime:
        return self._value

    def format(self, pattern: str = "ISO") -> str:
        if pattern == "ISO":
            return self._value.strftime("%Y-%m-%dT%H:%M:%S")
        return self._value.strftime(_toStrftime(pattern))

    def toString(self, date_format: str | None = None) -> str:  # noqa: N802
        if date_format is None:
            return self.format("yyyy/MM/dd HH:mm:ss")
        return self.format(date_format)

    def __str__(self) -> str:
        return self.toString()

    def year(self) -> int:
        return self._value.year

    def month(self) -> int:
        return self._value.month

    def day(self) -> int:
        return self._value.day

    def hours(self) -> int:
        return self._value.hour

    def minutes(self) -> int:
        return self._value.minute

    def seconds(self) -> int:
        return self._value.second

    def addYears(self, years_to_add: int) -> GeneralDateTime:  # noqa: N802
        return GeneralDateTime(self._value.replace(year=self._value.year + years_to_add))

    def addMonths(self, months_to_add: int) -> GeneralDateTime:  # noqa: N802
        # naive month add — sufficient for common use
        total = self._value.year * 12 + (self._value.month - 1) + months_to_add
        y, m0 = divmod(total, 12)
        return GeneralDateTime(self._value.replace(year=y, month=m0 + 1))

    def addDays(self, days_to_add: int) -> GeneralDateTime:  # noqa: N802
        return GeneralDateTime(self._value + timedelta(days=days_to_add))

    def addHours(self, hours_to_add: int) -> GeneralDateTime:  # noqa: N802
        return GeneralDateTime(self._value + timedelta(hours=hours_to_add))

    def addMinutes(self, minutes_to_add: int) -> GeneralDateTime:  # noqa: N802
        return GeneralDateTime(self._value + timedelta(minutes=minutes_to_add))

    def addSeconds(self, seconds_to_add: int) -> GeneralDateTime:  # noqa: N802
        return GeneralDateTime(self._value + timedelta(seconds=seconds_to_add))

    def toDate(self):  # noqa: N802
        from nts.arc.time.general_date import GeneralDate

        return GeneralDate.localDate(self._value.date())

    def __eq__(self, other: object) -> bool:
        return isinstance(other, GeneralDateTime) and self._value == other._value

    def __lt__(self, other: GeneralDateTime) -> bool:
        return self._value < other._value

    def __le__(self, other: GeneralDateTime) -> bool:
        return self._value <= other._value

    def __gt__(self, other: GeneralDateTime) -> bool:
        return self._value > other._value

    def __ge__(self, other: GeneralDateTime) -> bool:
        return self._value >= other._value

    def __hash__(self) -> int:
        return hash(self._value)
