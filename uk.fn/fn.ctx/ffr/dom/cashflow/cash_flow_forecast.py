"""CashFlowForecast — Java path parity."""
from __future__ import annotations

from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.cash_flow_period import CashFlowPeriod
from ffr.dom.cashflow.forecast_mode import ForecastMode
from nts.arc.layer.dom import AggregateRoot


class CashFlowForecast(AggregateRoot[str]):
    def __init__(
        self,
        period: CashFlowPeriod,
        mode: ForecastMode,
        forecast_inflow: CashFlowAmount | None,
        forecast_outflow: CashFlowAmount | None,
    ) -> None:
        AggregateRoot.__init__(self)
        self.id = f"{period.value()}|{mode.name}"
        self._period = period
        self._mode = mode
        self._forecast_inflow = forecast_inflow
        self._forecast_outflow = forecast_outflow

    @property
    def period(self) -> CashFlowPeriod:
        return self._period

    @property
    def mode(self) -> ForecastMode:
        return self._mode

    @property
    def forecastInflow(self) -> CashFlowAmount | None:
        return self._forecast_inflow

    @property
    def forecastOutflow(self) -> CashFlowAmount | None:
        return self._forecast_outflow

    def update(
        self,
        forecast_inflow: CashFlowAmount | None,
        forecast_outflow: CashFlowAmount | None,
    ) -> None:
        self._forecast_inflow = forecast_inflow
        self._forecast_outflow = forecast_outflow
