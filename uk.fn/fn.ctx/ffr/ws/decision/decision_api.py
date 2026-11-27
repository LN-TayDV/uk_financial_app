"""ffr.ws.decision.decision_api — Ninja routers for HOM-001 Decision Center.

Bounded Context: Financial Decision Support (HOM)
Endpoint: GET /home/decision-center?periodId=
Pattern: Thin controller → Application Service → Domain Service → Repository
"""

from __future__ import annotations

from typing import Any, Optional

from ninja import Router

from ffr.app.decision.application_service import (
    HomeDecisionCenterApplicationService,
    HomeDecisionCenterRequest,
)
from ffr.dom.decision.service_impl import DecisionSupportServiceImpl
from ffr.infra.decision.repository import DecisionRepository

router = Router(tags=["decision"])

# ---------------------------------------------------------------------------
# Wiring (Application Service + Domain Service + Repository)
# ---------------------------------------------------------------------------
_repository = DecisionRepository()
_domain_service = DecisionSupportServiceImpl(repository=_repository)
_app_service = HomeDecisionCenterApplicationService(
    domain_service=_domain_service, repository=_repository
)


def _json_body(request) -> dict[str, Any]:
    raw = request.body or b"{}"
    if not raw.strip():
        return {}
    import json

    data = json.loads(raw.decode("utf-8"))
    return data if isinstance(data, dict) else {}


@router.get("/home/decision-center")
def get_home_decision_center(request, period_id: str, company_id: Optional[str] = None):
    """Full decision-center VM (KPIs, table, chart, alerts, shortcuts).

    Query params:
    - periodId: required, e.g. "2026-Q3"
    - companyId: optional, defaults to "ABC"
    """
    if not period_id:
        return {"error": "periodId is required"}, 400

    req = HomeDecisionCenterRequest(
        period_id=period_id,
        company_id=company_id,
        include_forecast=True,
    )
    resp = _app_service.get_home_decision_center(req)
    return {
        "company": resp.company,
        "currentPeriod": resp.current_period,
        "certification": resp.certification,
        "cashPosition": resp.cash_position,
        "cashShortfall": resp.cash_shortfall,
        "kpis": resp.kpis,
        "quarterlyMetrics": resp.quarterly_metrics,
        "cashTrend": resp.cash_trend,
        "alerts": resp.alerts,
        "shortcuts": resp.shortcuts,
    }
