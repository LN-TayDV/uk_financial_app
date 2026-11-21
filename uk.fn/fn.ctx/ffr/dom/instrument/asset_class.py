"""ffr.dom.instrument.AssetClass — DG-02 enum (BR-I01: exactly one per Security)."""
from __future__ import annotations

from enum import Enum


class AssetClass(Enum):
    EQUITY = "EQUITY"
    BOND = "BOND"
    FUND = "FUND"
    ETF = "ETF"
    DERIVATIVE = "DERIVATIVE"

    def __str__(self) -> str:
        return self.name