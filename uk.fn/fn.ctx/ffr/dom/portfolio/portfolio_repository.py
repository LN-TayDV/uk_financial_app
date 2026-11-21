"""ffr.dom.portfolio.PortfolioRepository — DG-01 port (Java path parity)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.portfolio.portfolio import Portfolio


class PortfolioRepository(ABC):
    @abstractmethod
    def findById(self, portfolioId: str) -> Portfolio | None: ...

    @abstractmethod
    def save(self, portfolio: Portfolio) -> None: ...