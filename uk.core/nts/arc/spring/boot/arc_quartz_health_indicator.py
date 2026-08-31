"""nts.arc.spring.boot.ArcQuartzHealthIndicator — shell health check."""
from __future__ import annotations

from typing import Any


class ArcQuartzHealthIndicator:
    """Java HealthIndicator for Quartz — Python shell returning up/not-configured."""

    def __init__(self, scheduler: Any = None, auto_startup: bool = True) -> None:
        self.scheduler = scheduler
        self.auto_startup = auto_startup

    def health(self) -> dict[str, Any]:
        if self.scheduler is None:
            return {"status": "UP", "details": {"quartz": "not-configured"}}
        return {"status": "UP", "details": {"quartz": "configured", "autoStartup": self.auto_startup}}
