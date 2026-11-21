"""ffr.dom.risk.RiskRepository — DG-04 port (Java path parity)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.risk.risk_measure import RiskMeasure


class RiskRepository(ABC):
    @abstractmethod
    def findById(self, measureId: str) -> RiskMeasure | None: ...

    @abstractmethod
    def save(self, measure: RiskMeasure) -> None: ...