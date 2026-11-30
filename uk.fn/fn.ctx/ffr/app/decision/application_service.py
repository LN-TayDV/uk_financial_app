"""ffr.app.decision — Application service orchestrating domain services for HOM-001."""

from __future__ import annotations

from ffr.dom.decision.repository import DecisionRepository
from ffr.dom.decision.service import DecisionService
from ffr.dom.decision.decision import HomeDecisionCenterVM


class DecisionApplicationService(DecisionService):
    """Orchestrates DecisionRepository for HOM-001 (UC-HOM-001 View Decision Center)."""

    def __init__(self, repository: DecisionRepository) -> None:
        self._repo = repository

    def load_decision_center(self, period_id: str, company_id: str | None = None) -> HomeDecisionCenterVM:
        return self._repo.load_decision_center(period_id=period_id, company_id=company_id)

    def evaluate_cash_safety(self, liquidity: float, threshold: float) -> bool:
        # BR-HOM-001: cash position phải ≥ ngưỡng an toàn
        return liquidity >= threshold

    def alert_priority(self, alerts: list[dict]) -> list[dict]:
        # BR-HOM-003.3: Priority 1 CRITICAL shortfall, 2 headroom <25% WARN,
        # 3 DSO>25 WARN, 4 data freshness INFO
        order = {"CRITICAL": 0, "WARNING": 1, "INFO": 2}
        return sorted(alerts, key=lambda a: order.get(a.get("severity", "INFO"), 9))
