"""ffr.dom.instrument.SecurityStatus — DG-02 lifecycle enum."""
from __future__ import annotations

from enum import Enum


class SecurityStatus(Enum):
    ACTIVE = "ACTIVE"
    SUSPENDED = "SUSPENDED"
    DELISTED = "DELISTED"

    def __str__(self) -> str:
        return self.name