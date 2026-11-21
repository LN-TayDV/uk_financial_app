"""CashFlowForecastRepository — port (Java path parity)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.cashflow.cash_flow_forecast import CashFlowForecast
from ffr.dom.cashflow.cash_flow_period import CashFlowPeriod
from ffr.dom.cashflow.forecast_mode import ForecastMode


class CashFlowForecastRepository(ABC):
    @abstractmethod
    def findByPeriodAndMode(
        self, period: CashFlowPeriod, mode: ForecastMode
    ) -> CashFlowForecast: ...

    @abstractmethod
    def save(self, forecast: CashFlowForecast) -> None: ...
