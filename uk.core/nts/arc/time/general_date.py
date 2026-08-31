"""nts.arc.time.GeneralDate — Java path parity."""
from __future__ import annotations

from abc import ABC, abstractmethod
from calendar import monthrange
from datetime import date, datetime, timedelta, timezone
from typing import TYPE_CHECKING, Self

VN_TZ = timezone(timedelta(hours=7))

if TYPE_CHECKING:
    from nts.arc.time.calendar.day_of_week import DayOfWeek
    from nts.arc.time.year_month import YearMonth


class Clock(ABC):
    @abstractmethod
    def now(self) -> datetime: ...

    @abstractmethod
    def today(self) -> date: ...


class SystemClock(Clock):
    def now(self) -> datetime:
        return datetime.now(VN_TZ)

    def today(self) -> date:
        return self.now().date()


_DEFAULT = SystemClock()


def nowIso(clock: Clock | None = None) -> str:
    return (clock or _DEFAULT).now().isoformat()


def todayIso(clock: Clock | None = None) -> str:
    return (clock or _DEFAULT).today().isoformat()


class GeneralDate:
    """Immutable calendar date — Java ``nts.arc.time.GeneralDate``."""

    __slots__ = ("_value",)

    def __init__(self, value: date) -> None:
        self._value = value

    @classmethod
    def localDate(cls, d: date) -> Self:
        return cls(d)

    @classmethod
    def fromDate(cls, d: date) -> Self:
        return cls.localDate(d)

    @classmethod
    def fromLocalDate(cls, d: date | None) -> None | Self | date:
        if d is None:
            return None
        return cls.localDate(d)

    @classmethod
    def dayInYear(cls, year: int, day_in_year: int) -> Self:
        return cls(date.fromordinal(date(year, 1, 1).toordinal() + day_in_year - 1))

    @classmethod
    def ymd(cls, year: int, month: int, day: int) -> Self:
        return cls(date(year, month, day))

    @classmethod
    def fromString(cls, text: str, date_format: str) -> Self:
        return cls(datetime.strptime(text, _toStrptime(date_format)).date())

    @classmethod
    def parse(cls, text: str, date_format: str = "%Y-%m-%d") -> Self:
        """Parse date; default ISO ``yyyy-MM-dd``. Also accepts Java patterns via format map."""
        if date_format in ("yyyy-MM-dd", "ISO", "iso"):
            return cls(date.fromisoformat(text[:10]))
        if date_format in ("yyyy/MM/dd",):
            return cls.fromString(text, "yyyy/MM/dd")
        try:
            return cls.fromString(text, date_format)
        except ValueError:
            return cls(datetime.strptime(text, date_format).date())

    @classmethod
    def today(cls, clock: Clock | None = None) -> Self:
        return cls((clock or _DEFAULT).today())

    @classmethod
    def min(cls) -> Self:
        from nts.arc.time.date_time_constraints import DateTimeConstraints

        return DateTimeConstraints.LIMIT_DATE.min()

    @classmethod
    def max(cls) -> Self:
        from nts.arc.time.date_time_constraints import DateTimeConstraints

        return DateTimeConstraints.LIMIT_DATE.max()

    def addYears(self, years_to_add: int) -> GeneralDate:
        y = self._value.year + years_to_add
        m = self._value.month
        d = min(self._value.day, monthrange(y, m)[1])
        return GeneralDate(date(y, m, d))

    def addMonths(self, months_to_add: int) -> GeneralDate:
        total = self._value.year * 12 + (self._value.month - 1) + months_to_add
        y, m0 = divmod(total, 12)
        m = m0 + 1
        d = min(self._value.day, monthrange(y, m)[1])
        return GeneralDate(date(y, m, d))

    def addDays(self, days_to_add: int) -> GeneralDate:
        return GeneralDate(self._value + timedelta(days=days_to_add))


    def plusDays(self, days_to_add: int) -> GeneralDate:
        return self.addDays(days_to_add)

    def plusMonths(self, months_to_add: int) -> GeneralDate:
        return self.addMonths(months_to_add)

    def year(self) -> int:
        return self._value.year

    def month(self) -> int:
        return self._value.month

    def day(self) -> int:
        return self._value.day

    def yearMonth(self) -> YearMonth:
        from nts.arc.time.year_month import YearMonth

        return YearMonth.of(self.year(), self.month())

    def dayOfYear(self) -> int:
        return self._value.timetuple().tm_yday

    def dayOfWeek(self) -> int:
        # ISO: Monday=1 … Sunday=7 (matches java.time)
        return self._value.isoweekday()

    def dayOfWeekEnum(self) -> DayOfWeek:
        from nts.arc.time.calendar.day_of_week import DayOfWeek

        return DayOfWeek.valueOf(self.dayOfWeek())

    def lastDateInMonth(self) -> int:
        return monthrange(self._value.year, self._value.month)[1]

    def toLocalDate(self) -> date:
        return self._value

    def toDate(self) -> date:
        return self._value

    def before(self, compare_date: GeneralDate) -> bool:
        return self._value < compare_date._value

    def beforeOrEquals(self, compare_date: GeneralDate) -> bool:
        return self._value <= compare_date._value

    def after(self, compare_date: GeneralDate) -> bool:
        return self._value > compare_date._value

    def afterOrEquals(self, compare_date: GeneralDate) -> bool:
        return self._value >= compare_date._value

    def compareTo(self, other: GeneralDate) -> int:
        if self._value < other._value:
            return -1
        if self._value > other._value:
            return 1
        return 0

    def compare(self, other: GeneralDate) -> int:
        return self.compareTo(other)

    def validate(self) -> None:
        from nts.arc.time.date_time_constraints import DateTimeConstraints

        if not DateTimeConstraints.LIMIT_DATE.contains(self):
            raise RuntimeError("Invalid date")

    def toString(self, date_format: str | None = None) -> str:
        if date_format is None:
            return self._value.strftime("%Y/%m/%d")
        return self._value.strftime(_toStrptime(date_format))

    def format(self, date_format: str = "%Y-%m-%d") -> str:
        if date_format in ("yyyy-MM-dd", "ISO", "iso"):
            return self._value.isoformat()
        if date_format in ("yyyy/MM/dd",):
            return self.toString("yyyy/MM/dd")
        try:
            return self.toString(date_format)
        except ValueError:
            return self._value.strftime(date_format)

    def nextValue(self, is_increment: bool) -> GeneralDate:
        return self.addDays(1 if is_increment else -1)

    def increase(self) -> GeneralDate:
        return self.nextValue(True)

    def toWireJson(self) -> str:
        from nts.arc.time.general_date_wire import GeneralDateWire

        return GeneralDateWire.toJson(self)

    @classmethod
    def fromWireJsonInstant(cls, text: str) -> GeneralDate | None:
        from nts.arc.time.general_date_wire import GeneralDateWire

        return GeneralDateWire.fromJsonInstant(text)

    def __lt__(self, other: object) -> bool:
        if not isinstance(other, GeneralDate):
            return NotImplemented
        return self._value < other._value

    def __le__(self, other: object) -> bool:
        if not isinstance(other, GeneralDate):
            return NotImplemented
        return self._value <= other._value

    def __gt__(self, other: object) -> bool:
        if not isinstance(other, GeneralDate):
            return NotImplemented
        return self._value > other._value

    def __ge__(self, other: object) -> bool:
        if not isinstance(other, GeneralDate):
            return NotImplemented
        return self._value >= other._value

    def __eq__(self, other: object) -> bool:
        return isinstance(other, GeneralDate) and self._value == other._value

    def __hash__(self) -> int:
        return hash(self._value)

    def __str__(self) -> str:
        return self.toString()

    def __repr__(self) -> str:
        return f"GeneralDate({self})"


def _toStrptime(java_or_py: str) -> str:
    """Map common Java DateTimeFormatter patterns to strptime."""
    mapping = {
        "yyyy/MM/dd": "%Y/%m/%d",
        "yyyy-MM-dd": "%Y-%m-%d",
        "yyyy/MM/dd HH:mm:ss": "%Y/%m/%d %H:%M:%S",
        "yyyy-MM-dd HH:mm:ss": "%Y-%m-%d %H:%M:%S",
        "yyyy-MM-dd'T'HH:mm:ss": "%Y-%m-%dT%H:%M:%S",
    }
    return mapping.get(java_or_py, java_or_py)
