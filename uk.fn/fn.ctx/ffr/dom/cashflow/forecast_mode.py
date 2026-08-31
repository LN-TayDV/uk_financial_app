"""ForecastMode — Java path parity."""
from __future__ import annotations

from enum import Enum


class ForecastMode(str, Enum):
    WEEKLY_13 = "WEEKLY_13"
    MONTHLY = "MONTHLY"
