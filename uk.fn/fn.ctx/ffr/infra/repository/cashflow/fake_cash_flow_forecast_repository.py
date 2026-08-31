"""FakeCashFlowForecastRepository — Java path parity."""
from __future__ import annotations

from decimal import Decimal
from threading import RLock

from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.cash_flow_forecast import CashFlowForecast
from ffr.dom.cashflow.cash_flow_forecast_repository import (
    CashFlowForecastRepository,
)
from ffr.dom.cashflow.cash_flow_period import CashFlowPeriod
from ffr.dom.cashflow.forecast_mode import ForecastMode
from ffr.infra.repository.cashflow.java_random import (
    JavaRandom,
    javaStringHashcode,
)


class FakeCashFlowForecastRepository(CashFlowForecastRepository):
    def __init__(self) -> None:
        self._store: dict[str, CashFlowForecast] = {}
        self._lock = RLock()

    def findByPeriodAndMode(
        self, period: CashFlowPeriod, mode: ForecastMode
    ) -> CashFlowForecast:
        key = f"{period.value()}|{mode.name}"
        with self._lock:
            if key not in self._store:
                self._store[key] = self._fakeBaseline(period, mode)
            return self._store[key]

    def save(self, forecast: CashFlowForecast) -> None:
        key = f"{forecast.period.value()}|{forecast.mode.name}"
        with self._lock:
            self._store[key] = forecast

    def clear(self) -> None:
        with self._lock:
            self._store.clear()

    @staticmethod
    def _fakeBaseline(period: CashFlowPeriod, mode: ForecastMode) -> CashFlowForecast:
        # Java: new Random((period.value() + mode).hashCode()) — enum concat uses name()
        rnd = JavaRandom(javaStringHashcode(period.value() + mode.name))
        inflow = CashFlowAmount(Decimal(300 + rnd.nextInt(500)))
        outflow = CashFlowAmount(Decimal(250 + rnd.nextInt(450)))
        return CashFlowForecast(period, mode, inflow, outflow)
