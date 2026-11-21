"""ffr.dom.valuation.RunStatus — DG-03 valuation run lifecycle enum."""
from __future__ import annotations

from enum import Enum


class RunStatus(Enum):
    QUEUED = "QUEUED"
    RUNNING = "RUNNING"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"

    def __str__(self) -> str:
        return self.name