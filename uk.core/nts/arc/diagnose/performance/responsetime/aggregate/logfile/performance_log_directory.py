"""nts.arc.diagnose.performance.responsetime.aggregate.logfile.PerformanceLogDirectory."""
from __future__ import annotations

from pathlib import Path


class PerformanceLogDirectory:
    def __init__(self, path: str | Path = "logs/performance") -> None:
        self.path = Path(path)

    def ensure(self) -> Path:
        self.path.mkdir(parents=True, exist_ok=True)
        return self.path

    def resolve(self, file_name: str) -> Path:
        return self.path / file_name
