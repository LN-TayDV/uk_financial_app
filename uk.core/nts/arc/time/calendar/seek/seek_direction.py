"""nts.arc.time.calendar.seek.SeekDirection."""
from __future__ import annotations

from enum import Enum


class SeekDirection(Enum):
    PREVIOUS = "PREVIOUS"
    NEXT = "NEXT"
