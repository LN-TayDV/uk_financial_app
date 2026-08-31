"""CashFlowDirection — Java path parity."""
from __future__ import annotations

from enum import Enum


class CashFlowDirection(str, Enum):
    INFLOW = "INFLOW"
    OUTFLOW = "OUTFLOW"
