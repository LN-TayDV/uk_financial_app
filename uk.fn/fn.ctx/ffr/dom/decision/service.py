"""ffr.dom.decision.service — Domain service (ABC) cho HOM-001 business rules."""

from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.decision.decision import HomeDecisionCenterVM


class DecisionService(ABC):
    """Quy tắc nghiệp vụ trung tâm ra quyết định (pure, injectable)."""

    @abstractmethod
    def load_decision_center(self, period_id: str, company_id: str | None = None) -> HomeDecisionCenterVM:
        """Tải toàn bộ VM trung tâm ra quyết định cho kỳ."""
        raise NotImplementedError

    @abstractmethod
    def evaluate_cash_safety(self, liquidity: float, threshold: float) -> bool:
        """BR-HOM-001: cash position phải ≥ ngưỡng an toàn."""
        raise NotImplementedError

    @abstractmethod
    def alert_priority(self, alerts: list[dict]) -> list[dict]:
        """Sắp xếp cảnh báo theo ưu tiên (BR-HOM-003.3)."""
        raise NotImplementedError
