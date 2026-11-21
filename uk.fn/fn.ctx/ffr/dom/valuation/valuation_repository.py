"""ffr.dom.valuation.ValuationRepository — DG-03 port (Java path parity)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.valuation.valuation_model import ValuationModel


class ValuationRepository(ABC):
    @abstractmethod
    def findById(self, modelId: str) -> ValuationModel | None: ...

    @abstractmethod
    def save(self, model: ValuationModel) -> None: ...