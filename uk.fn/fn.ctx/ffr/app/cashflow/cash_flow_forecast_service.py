"""CashFlowForecastService — Java path parity."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal

from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.cash_flow_forecast import CashFlowForecast
from ffr.dom.cashflow.cash_flow_forecast_repository import (
    CashFlowForecastRepository,
)
from ffr.dom.cashflow.cash_flow_period import CashFlowPeriod
from ffr.dom.cashflow.forecast_mode import ForecastMode


@dataclass(frozen=True, slots=True)
class CashFlowForecastDto:
    period: str
    mode: str
    forecast_inflow: Decimal | None
    forecast_outflow: Decimal | None

    @staticmethod
    def fromDomain(forecast: CashFlowForecast) -> CashFlowForecastDto:
        return CashFlowForecastDto(
            period=forecast.period.value(),
            mode=forecast.mode.name,
            forecast_inflow=_v(forecast.forecastInflow),
            forecast_outflow=_v(forecast.forecastOutflow),
        )

    def toWire(self) -> dict:
        return {
            "period": self.period,
            "mode": self.mode,
            "forecastInflow": _num(self.forecast_inflow),
            "forecastOutflow": _num(self.forecast_outflow),
        }


def _v(amount: CashFlowAmount | None) -> Decimal | None:
    return None if amount is None else amount.v()


def _num(value: Decimal | None) -> float | None:
    return None if value is None else float(value)


class CashFlowForecastService:
    def __init__(self, repository: CashFlowForecastRepository) -> None:
        self._repository = repository

    def find(self, period: str, mode: str) -> CashFlowForecastDto:
        forecast = self._repository.findByPeriodAndMode(
            CashFlowPeriod(period), ForecastMode[mode]
        )
        return CashFlowForecastDto.fromDomain(forecast)

    def save(self, dto: CashFlowForecastDto) -> None:
        period = CashFlowPeriod(dto.period)
        mode = ForecastMode[dto.mode]
        forecast = self._repository.findByPeriodAndMode(period, mode)
        forecast.update(
            CashFlowAmount.of(dto.forecast_inflow),
            CashFlowAmount.of(dto.forecast_outflow),
        )
        self._repository.save(forecast)
