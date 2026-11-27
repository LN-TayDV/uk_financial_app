"""ffr.ws.cashflow_scenario.scenario_api — Ninja routers for CAS-102 scenarios.

Bounded Context: Cash Flow & Liquidity Management (CAS)
Endpoints:
  GET    /api/settings/cf/scenarios          → list scenarios
  POST   /api/settings/cf/scenarios          → create scenario
  PUT    /api/settings/cf/scenarios          → batch update (full list replace)
  DELETE /api/settings/cf/scenarios/{id}     → delete scenario
  POST   /api/settings/cf/scenarios/{id}/default → set default
"""

from __future__ import annotations

from typing import Any, Optional

from ninja import Router

from ffr.app.cashflow_scenario.application_service import (
    ScenarioApplicationService,
    ScenarioBatchUpdateRequest,
    ScenarioCreateRequest,
    ScenarioDeleteRequest,
    ScenarioListRequest,
    ScenarioSetDefaultRequest,
)
from ffr.dom.cashflow_scenario.service import ScenarioServiceImpl
from ffr.infra.cashflow_scenario.repository import ScenarioRepository

router = Router(tags=["cashflow-scenario"])

# ---------------------------------------------------------------------------
# Wiring
# ---------------------------------------------------------------------------
_repository = ScenarioRepository()
_domain_service = ScenarioServiceImpl(repository=_repository)
_app_service = ScenarioApplicationService(
    domain_service=_domain_service, repository=_repository
)


def _json_body(request) -> dict[str, Any]:
    raw = request.body or b"{}"
    if not raw.strip():
        return {}
    import json

    data = json.loads(raw.decode("utf-8"))
    return data if isinstance(data, dict) else {}


@router.get("/settings/cf/scenarios")
def list_scenarios(request):
    """Lấy danh sách kịch bản dự báo dòng tiền + kịch bản mặc định."""
    resp = _app_service.list_scenarios(ScenarioListRequest())
    return {"data": resp.scenarios, "defaultScenarioId": resp.default_scenario_id}


@router.post("/settings/cf/scenarios")
def create_scenario(request):
    """Tạo kịch bản dự báo mới."""
    body = _json_body(request)
    resp = _app_service.create_scenario(ScenarioCreateRequest(data=body))
    return {"data": resp.scenario.as_dict()}


@router.put("/settings/cf/scenarios")
def update_scenarios(request):
    """Thay thế toàn bộ danh sách kịch bản (batch save)."""
    body = _json_body(request)
    scenarios = body.get("scenarios", [])
    resp = _app_service.update_scenarios(ScenarioBatchUpdateRequest(scenarios=scenarios))
    return {
        "data": resp.scenarios,
        "defaultScenarioId": resp.default_scenario_id,
    }


@router.delete("/settings/cf/scenarios/{scenario_id}")
def delete_scenario(request, scenario_id: str):
    """Xóa một kịch bản."""
    _app_service.delete_scenario(ScenarioDeleteRequest(scenario_id=scenario_id))
    return {"ok": True}


@router.post("/settings/cf/scenarios/{scenario_id}/default")
def set_default_scenario(request, scenario_id: str):
    """Đặt kịch bản làm mặc định (chỉ 1 mặc định)."""
    resp = _app_service.set_default_scenario(
        ScenarioSetDefaultRequest(scenario_id=scenario_id)
    )
    return {
        "data": resp.scenarios,
        "defaultScenarioId": resp.default_scenario_id,
    }
