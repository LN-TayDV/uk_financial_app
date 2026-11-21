"""FakeCashFlowForecastSeriesRepository — Java path parity."""
from __future__ import annotations

from decimal import Decimal

from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.series.cash_flow_category import CashFlowCategory
from ffr.dom.cashflow.series.cash_flow_direction import CashFlowDirection
from ffr.dom.cashflow.series.cash_flow_forecast_series import (
    CashFlowForecastSeries,
)
from ffr.dom.cashflow.series.cash_flow_forecast_series_repository import (
    CashFlowForecastSeriesRepository,
)
from ffr.dom.cashflow.series.cash_flow_period_key import CashFlowPeriodKey
from ffr.dom.cashflow.series.cash_flow_series_entry import CashFlowSeriesEntry
from ffr.dom.cashflow.series.cash_flow_series_granularity import (
    CashFlowSeriesGranularity,
)
from ffr.dom.cashflow.series.quarter import Quarter
from ffr.infra.repository.cashflow.java_random import (
    JavaRandom,
    javaStringHashcode,
)
from nts.arc.time.calendar.year import Year
from nts.arc.time.general_date import GeneralDate


class FakeCashFlowForecastSeriesRepository(CashFlowForecastSeriesRepository):
    def findSeries(
        self,
        granularity: CashFlowSeriesGranularity,
        reference_end: GeneralDate,
        bucket_count: int,
    ) -> CashFlowForecastSeries:
        buckets = self._buildBuckets(granularity, reference_end, bucket_count)
        entries: list[CashFlowSeriesEntry] = []
        for bucket in buckets:
            for category in CashFlowCategory:
                entries.append(self._fakeEntry(bucket, category))
        return CashFlowForecastSeries(granularity, entries)

    def _buildBuckets(
        self,
        granularity: CashFlowSeriesGranularity,
        reference_end: GeneralDate,
        bucket_count: int,
    ) -> list[CashFlowPeriodKey]:
        keys: list[CashFlowPeriodKey] = []
        for i in range(bucket_count - 1, -1, -1):
            if granularity is CashFlowSeriesGranularity.DAY:
                anchor = reference_end.addDays(-i)
                key = CashFlowPeriodKey.ofDay(anchor)
            elif granularity is CashFlowSeriesGranularity.MONTH:
                anchor = reference_end.addMonths(-i)
                key = CashFlowPeriodKey.ofMonth(anchor.year(), anchor.month())
            elif granularity is CashFlowSeriesGranularity.QUARTER:
                anchor = reference_end.addMonths(-i * 3)
                key = CashFlowPeriodKey.ofQuarter(
                    Quarter.ofMonth(anchor.year(), anchor.month())
                )
            else:
                anchor = reference_end.addYears(-i)
                key = CashFlowPeriodKey.ofYear(Year(anchor.year()))
            if not keys or keys[-1] != key:
                keys.append(key)
        return keys

    @staticmethod
    def _fakeEntry(
        bucket: CashFlowPeriodKey, category: CashFlowCategory
    ) -> CashFlowSeriesEntry:
        rnd = JavaRandom(javaStringHashcode(f"{bucket.label()}|{category.name}"))
        base = 200 if category.direction() is CashFlowDirection.INFLOW else 100
        magnitude = base + rnd.nextInt(300)
        amount_value = (
            Decimal(-magnitude)
            if category.direction() is CashFlowDirection.OUTFLOW
            else Decimal(magnitude)
        )
        return CashFlowSeriesEntry(bucket, category, CashFlowAmount(amount_value))
