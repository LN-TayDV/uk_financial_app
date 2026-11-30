"""ffr.dom.decision.repository — Repository port (ABC) cho HOM-001 Decision Center."""

from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.decision.decision import HomeDecisionCenterVM


class DecisionRepository(ABC):
    """Cổng truy xuất dữ liệu trung tâm ra quyết định (HOM-001)."""

    @abstractmethod
    def load_decision_center(self, period_id: str, company_id: str | None = None) -> HomeDecisionCenterVM: ...
