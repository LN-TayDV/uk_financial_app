"""ffr.dom.instrument.SecurityRepository — DG-02 port (Java path parity)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.instrument.security import Security


class SecurityRepository(ABC):
    @abstractmethod
    def findById(self, securityId: str) -> Security | None: ...

    @abstractmethod
    def findBySymbol(self, symbol: str) -> Security | None: ...

    @abstractmethod
    def save(self, security: Security) -> None: ...