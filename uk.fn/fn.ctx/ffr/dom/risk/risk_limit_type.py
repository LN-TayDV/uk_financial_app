"""ffr.dom.risk.RiskLimitType — DG-04 enum."""
from __future__ import annotations

from enum import Enum


class RiskLimitType(Enum):
    VAR_LIMIT = "VAR_LIMIT"
    DRAWDOWN_LIMIT = "DRAWDOWN_LIMIT"
    CONCENTRATION_LIMIT = "CONCENTRATION_LIMIT"

    def __str__(self) -> str:
        return self.name