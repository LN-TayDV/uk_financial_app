"""nts.arc.task.data.EventType."""
from __future__ import annotations

from enum import Enum


class EventType(str, Enum):
    INSERT = "INSERT"
    UPDATE = "UPDATE"
