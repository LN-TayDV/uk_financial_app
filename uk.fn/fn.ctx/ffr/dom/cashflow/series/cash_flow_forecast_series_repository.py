"""CashFlowForecastSeriesRepository — port (Java path parity)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.cashflow.series.cash_flow_forecast_series import (
    CashFlowForecastSeries,
)
from ffr.dom.cashflow.series.cash_flow_series_granularity import (
    CashFlowSeriesGranularity,
)
from nts.arc.time.general_date import GeneralDate


class CashFlowForecastSeriesRepository(ABC):
    @abstractmethod
    def findSeries(
        self,
        granularity: CashFlowSeriesGranularity,
        reference_end: GeneralDate,
        bucket_count: int,
    ) -> CashFlowForecastSeries: ...
