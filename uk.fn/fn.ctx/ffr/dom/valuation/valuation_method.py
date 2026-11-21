"""ffr.dom.valuation.ValuationMethod — DG-03 enum."""
from __future__ import annotations

from enum import Enum


class ValuationMethod(Enum):
    DCF = "DCF"
    COMPARABLES = "COMPARABLES"
    DDM = "DDM"
    NAV = "NAV"

    def __str__(self) -> str:
        return self.name