"""ffr.dom.valuation.ModelStatus — DG-03 valuation model lifecycle enum."""
from __future__ import annotations

from enum import Enum


class ModelStatus(Enum):
    DRAFT = "DRAFT"
    PUBLISHED = "PUBLISHED"
    ARCHIVED = "ARCHIVED"

    def __str__(self) -> str:
        return self.name