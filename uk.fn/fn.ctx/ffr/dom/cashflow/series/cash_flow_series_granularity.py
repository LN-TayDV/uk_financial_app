"""CashFlowSeriesGranularity — Java path parity."""
from __future__ import annotations

from enum import Enum


class CashFlowSeriesGranularity(str, Enum):
    DAY = "DAY"
    MONTH = "MONTH"
    QUARTER = "QUARTER"
    YEAR = "YEAR"
