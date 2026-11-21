"""
ffr.ws.cashflow.CashFlowWebService — Java path parity.

Thin WS facade over app services. Ninja routers live in ``cashflow_api``.
"""
from __future__ import annotations

from decimal import Decimal
from threading import RLock
from typing import Any

from ffr.app.cashflow.cash_flow_actual_service import (
    CashFlowActualDto,
    CashFlowActualService,
)
from ffr.app.cashflow.cash_flow_forecast_series_service import (
    CashFlowForecastSeriesDto,
    CashFlowForecastSeriesService,
    CashFlowSeriesRequestDto,
)
from ffr.app.cashflow.cash_flow_forecast_service import (
    CashFlowForecastDto,
    CashFlowForecastService,
)
from ffr.app.cashflow.cash_flow_setting_service import (
    CashFlowSettingDto,
    CashFlowSettingService,
)
from ffr.app.cashflow.cash_flow_statement_service import CashFlowStatementService
from ffr.infra.repository.cashflow.fake_cash_flow_actual_repository import (
    FakeCashFlowActualRepository,
)
from ffr.infra.repository.cashflow.fake_cash_flow_forecast_repository import (
    FakeCashFlowForecastRepository,
)
from ffr.infra.repository.cashflow.fake_cash_flow_forecast_series_repository import (
    FakeCashFlowForecastSeriesRepository,
)
from ffr.infra.repository.cashflow.in_memory_cash_flow_setting_repository import (
    InMemoryCashFlowSettingRepository,
)
from ffr.infra.repository.cashflow.in_memory_cash_flow_statement_repository import (
    InMemoryCashFlowStatementRepository,
)

_lock = RLock()
_instance: CashFlowWebService | None = None
_actual_repo = FakeCashFlowActualRepository()
_forecast_repo = FakeCashFlowForecastRepository()
_setting_repo = InMemoryCashFlowSettingRepository()
_series_repo = FakeCashFlowForecastSeriesRepository()
_statement_repo = InMemoryCashFlowStatementRepository()


class CashFlowWebService:
    """Java ``CashFlowWebService`` method surface."""

    def __init__(
        self,
        actual_service: CashFlowActualService,
        forecast_service: CashFlowForecastService,
        setting_service: CashFlowSettingService,
        forecast_series_service: CashFlowForecastSeriesService,
        statement_service: CashFlowStatementService | None = None,
    ) -> None:
        self._actual_service = actual_service
        self._forecast_service = forecast_service
        self._setting_service = setting_service
        self._forecast_series_service = forecast_series_service
        self._statement_service = statement_service

    def findActual(self, period: str) -> CashFlowActualDto:
        return self._actual_service.find(period)

    def saveActual(self, request: CashFlowActualDto) -> None:
        self._actual_service.save(request)

    def findForecast(self, period: str, mode: str) -> CashFlowForecastDto:
        return self._forecast_service.find(period, mode)

    def saveForecast(self, request: CashFlowForecastDto) -> None:
        self._forecast_service.save(request)

    def findSetting(self) -> CashFlowSettingDto:
        return self._setting_service.find()

    def saveSetting(self, request: CashFlowSettingDto) -> None:
        self._setting_service.save(request)

    def findSeries(self, request: CashFlowSeriesRequestDto) -> CashFlowForecastSeriesDto:
        return self._forecast_series_service.find(request)

    def findStatement(self, period_id: str, account_id: str) -> dict[str, Any]:
        """Tìm cash flow statement theo period + account (ACC-001)."""
        if self._statement_service is None:
            raise RuntimeError("StatementService not configured")
        statement = self._statement_service.findByPeriod(period_id, account_id)
        return statement.toDict()


def buildCashflowWebService() -> CashFlowWebService:
    return CashFlowWebService(
        actual_service=CashFlowActualService(_actual_repo),
        forecast_service=CashFlowForecastService(_forecast_repo),
        setting_service=CashFlowSettingService(_setting_repo),
        forecast_series_service=CashFlowForecastSeriesService(_series_repo),
        statement_service=CashFlowStatementService(_statement_repo),
    )


def getCashflowWebService() -> CashFlowWebService:
    global _instance
    with _lock:
        if _instance is None:
            _instance = buildCashflowWebService()
        return _instance


def resetCashflowSingletons() -> None:
    global _instance
    with _lock:
        _actual_repo.clear()
        _forecast_repo.clear()
        _setting_repo.clear()
        _instance = None


def actualDtoFromPayload(payload: dict[str, Any] | None) -> CashFlowActualDto:
    data = payload or {}
    return CashFlowActualDto(
        period=str(data.get("period") or "2026/06"),
        cfo=_dec(data.get("cfo")),
        cfi=_dec(data.get("cfi")),
        cff=_dec(data.get("cff")),
        capex=_dec(data.get("capex")),
        change_nwc=_dec(data.get("changeNwc", data.get("change_nwc"))),
    )


def forecastDtoFromPayload(payload: dict[str, Any] | None) -> CashFlowForecastDto:
    data = payload or {}
    return CashFlowForecastDto(
        period=str(data.get("period") or "2026/06"),
        mode=str(data.get("mode") or "WEEKLY_13"),
        forecast_inflow=_dec(data.get("forecastInflow", data.get("forecast_inflow"))),
        forecast_outflow=_dec(data.get("forecastOutflow", data.get("forecast_outflow"))),
    )


def settingDtoFromPayload(payload: dict[str, Any] | None) -> CashFlowSettingDto:
    data = payload or {}
    return CashFlowSettingDto(
        transaction_cost=_dec(data.get("transactionCost", data.get("transaction_cost"))),
        cash_flow_variance=_dec(
            data.get("cashFlowVariance", data.get("cash_flow_variance"))
        ),
        opportunity_cost=_dec(data.get("opportunityCost", data.get("opportunity_cost"))),
        lower_limit=_dec(data.get("lowerLimit", data.get("lower_limit"))),
        configured=False,
    )


def seriesRequestFromPayload(payload: dict[str, Any] | None) -> CashFlowSeriesRequestDto:
    data = payload or {}
    return CashFlowSeriesRequestDto(
        granularity=str(data.get("granularity") or "MONTH"),
        year=int(data.get("year") or 2026),
        month=int(data.get("month") or 6),
        day=int(data.get("day") or 30),
        bucket_count=int(
            data["bucketCount"]
            if "bucketCount" in data
            else data.get("bucket_count", 6)
        ),
    )


def _dec(value: Any) -> Decimal | None:
    if value is None or value == "":
        return None
    return Decimal(str(value))
