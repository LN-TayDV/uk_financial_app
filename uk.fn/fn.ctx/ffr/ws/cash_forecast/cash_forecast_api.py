"""ffr.ws.cash_forecast — Ninja API endpoints for CAS-002 Cash Flow Forecast.

Thin facade over CashForecastApplicationService. No business logic here.
"""

from __future__ import annotations

from typing import Any

from ninja import Router

from ffr.app.cash_forecast.application_service import CashForecastApplicationService
from ffr.dom.cash_forecast.cash_forecast import (
    CompareQuery,
    ForecastRunCommand,
    ForecastRunQuery,
    HomeAlertQuery,
    LockCommand,
    SaveVersionCommand,
    UnlockCommand,
)
from ffr.infra.cash_forecast.in_memory_cash_forecast_repository import InMemoryCashForecastRepository

router = Router(tags=["cash-forecast"])

_repo = InMemoryCashForecastRepository()
_service = CashForecastApplicationService(_repo)


@router.post("/cf/forecast/run")
def run_forecast(request, payload: dict[str, Any]) -> dict[str, Any]:
    """POST /api/cf/forecast/run → ForecastRunResult."""
    cmd = ForecastRunCommand(
        scenario_id=payload["scenarioId"],
        horizon_days=payload.get("horizonDays", 91),
        feed_from_ap_ar=payload.get("feedFromApAr", False),
        period_id=payload.get("periodId"),
    )
    result = _service.run_forecast(ForecastRunQuery(
        scenario_id=cmd.scenario_id,
        horizon_days=cmd.horizon_days,
        period_id=cmd.period_id,
    ))
    return result.to_dict()


@router.post("/cf/forecast/versions")
def save_version(request, payload: dict[str, Any]) -> dict[str, Any]:
    """POST /api/cf/forecast/versions → ScenarioVersionDTO."""
    cmd = SaveVersionCommand(
        scenario_id=payload["scenarioId"],
        forecast_result=payload["forecastResult"],  # Will be parsed by service
    )
    # Mock: just create from the forecast result
    result = _service.save_version(cmd)
    return result.to_dict()


@router.get("/cf/forecast/versions")
def list_versions(request, scenario_id: str) -> dict[str, Any]:
    """GET /api/cf/forecast/versions?scenarioId= → ScenarioVersionDTO[]."""
    versions = _service.list_versions(scenario_id)
    return {"versions": [v.to_dict() for v in versions]}


@router.post("/cf/forecast/versions/{version_id}/lock")
def lock_version(request, version_id: str) -> dict[str, Any]:
    """POST /api/cf/forecast/versions/{id}/lock → ScenarioVersionDTO."""
    cmd = LockCommand(version_id=version_id)
    result = _service.lock_version(cmd)
    return result.to_dict()


@router.post("/cf/forecast/versions/{version_id}/unlock")
def unlock_version(request, version_id: str) -> dict[str, Any]:
    """POST /api/cf/forecast/versions/{id}/unlock → ScenarioVersionDTO."""
    cmd = UnlockCommand(version_id=version_id)
    result = _service.unlock_version(cmd)
    return result.to_dict()


@router.delete("/cf/forecast/versions/{version_id}")
def delete_version(request, version_id: str) -> dict[str, Any]:
    """DELETE /api/cf/forecast/versions/{id} → {ok: true}."""
    _service.delete_version(version_id)
    return {"ok": True}


@router.get("/cf/forecast/home-alert")
def get_home_alert(request, period_id: str) -> dict[str, Any]:
    """GET /api/cf/forecast/home-alert?periodId= → HomeAlertPayload | null."""
    query = HomeAlertQuery(period_id=period_id)
    result = _service.get_home_alert(query)
    if result is None:
        return {}
    return result.to_dict()


@router.get("/cf/forecast/compare")
def compare_versions(request, a: str, b: str) -> dict[str, Any]:
    """GET /api/cf/forecast/compare?a=&b= → CompareResult."""
    query = CompareQuery(a=a, b=b)
    result = _service.compare_versions(query)
    return result.to_dict()