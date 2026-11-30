"""ffr.ws.decision — Ninja API endpoints cho HOM-001 Decision Center.

Thin facade over DecisionApplicationService. No business logic here.
"""

from __future__ import annotations

from ninja import Router

from ffr.app.decision.application_service import DecisionApplicationService
from ffr.infra.decision.in_memory_decision_repository import InMemoryDecisionRepository

router = Router(tags=["decision"])

_service = DecisionApplicationService(InMemoryDecisionRepository())


@router.get("/decision-center")
def get_decision_center(request, period_id: str, company_id: str | None = None):
    """GET /api/v1/home/decision-center?periodId= → Full decision-center VM."""
    vm = _service.load_decision_center(period_id=period_id, company_id=company_id)
    return vm.to_dict()
