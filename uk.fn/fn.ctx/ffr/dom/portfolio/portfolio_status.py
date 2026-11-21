"""ffr.dom.portfolio.PortfolioStatus — DG-01 lifecycle enum."""
from __future__ import annotations

from enum import Enum


class PortfolioStatus(Enum):
    """DRAFT (editable) → ACTIVE (rebalance/view) → ARCHIVED (read-only) / CLOSED."""

    DRAFT = "DRAFT"
    ACTIVE = "ACTIVE"
    ARCHIVED = "ARCHIVED"
    CLOSED = "CLOSED"

    def __str__(self) -> str:
        return self.name