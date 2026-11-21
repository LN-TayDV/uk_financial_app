"""ffr.dom.risk.VaRMethod — DG-04 enum (Tsay Ch 7 / RiskMetrics)."""
from __future__ import annotations

from enum import Enum


class VaRMethod(Enum):
    HISTORICAL = "HISTORICAL"
    PARAMETRIC = "PARAMETRIC"
    MONTE_CARLO = "MONTE_CARLO"

    def __str__(self) -> str:
        return self.name