"""ffr.dom.risk.RiskType — DG-04 enum."""
from __future__ import annotations

from enum import Enum


class RiskType(Enum):
    VAR = "VAR"
    CVAR = "CVAR"
    DRAWDOWN = "DRAWDOWN"
    VOLATILITY = "VOLATILITY"
    BETA = "BETA"

    def __str__(self) -> str:
        return self.name