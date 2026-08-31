"""CashFlowPeriodKey — Java path parity."""
from __future__ import annotations

from nts.arc.time.calendar.period.date_period import DatePeriod
from nts.arc.time.calendar.year import Year
from nts.arc.time.general_date import GeneralDate
from ffr.dom.cashflow.series.cash_flow_series_granularity import (
    CashFlowSeriesGranularity,
)
from ffr.dom.cashflow.series.quarter import Quarter


class CashFlowPeriodKey:
    def __init__(
        self,
        granularity: CashFlowSeriesGranularity,
        range_: DatePeriod,
        label: str,
    ) -> None:
        self._granularity = granularity
        self._range = range_
        self._label = label

    @classmethod
    def ofDay(cls, d: GeneralDate) -> CashFlowPeriodKey:
        return cls(CashFlowSeriesGranularity.DAY, DatePeriod.oneDay(d), str(d))

    @classmethod
    def ofMonth(cls, year: int, month: int) -> CashFlowPeriodKey:
        first = GeneralDate.ymd(year, month, 1)
        last = GeneralDate.ymd(year, month, first.lastDateInMonth())
        label = f"{year:04d}-{month:02d}"
        return cls(CashFlowSeriesGranularity.MONTH, DatePeriod(first, last), label)

    @classmethod
    def ofQuarter(cls, quarter: Quarter) -> CashFlowPeriodKey:
        return cls(
            CashFlowSeriesGranularity.QUARTER,
            DatePeriod(quarter.firstGeneralDate(), quarter.lastGeneralDate()),
            quarter.label(),
        )

    @classmethod
    def ofYear(cls, year: Year) -> CashFlowPeriodKey:
        first = GeneralDate.ymd(year.v(), 1, 1)
        last = GeneralDate.ymd(year.v(), 12, 31)
        return cls(CashFlowSeriesGranularity.YEAR, DatePeriod(first, last), str(year.v()))

    def toGranularity(self, target: CashFlowSeriesGranularity) -> CashFlowPeriodKey:
        anchor = self._range.start()
        if target is CashFlowSeriesGranularity.DAY:
            return CashFlowPeriodKey.ofDay(anchor)
        if target is CashFlowSeriesGranularity.MONTH:
            return CashFlowPeriodKey.ofMonth(anchor.year(), anchor.month())
        if target is CashFlowSeriesGranularity.QUARTER:
            return CashFlowPeriodKey.ofQuarter(Quarter.ofMonth(anchor.year(), anchor.month()))
        return CashFlowPeriodKey.ofYear(Year(anchor.year()))

    def granularity(self) -> CashFlowSeriesGranularity:
        return self._granularity

    def range(self) -> DatePeriod:
        return self._range

    def label(self) -> str:
        return self._label

    def __lt__(self, other: CashFlowPeriodKey) -> bool:
        return self._range.start() < other._range.start()

    def __eq__(self, other: object) -> bool:
        return (
            isinstance(other, CashFlowPeriodKey)
            and self._granularity == other._granularity
            and self._range == other._range
        )

    def __hash__(self) -> int:
        return hash((self._granularity, self._range))
