"""nts.arc.diagnose.performance.responsetime.aggregate.logfile.PerformanceLogFile."""
from __future__ import annotations

from pathlib import Path


class PerformanceLogFile:
    def __init__(self, path: str | Path) -> None:
        self.path = Path(path)

    def append(self, line: str) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self.path.open("a", encoding="utf-8") as fh:
            fh.write(line.rstrip("\n") + "\n")

    def readLines(self) -> list[str]:
        if not self.path.exists():
            return []
        return self.path.read_text(encoding="utf-8").splitlines()
