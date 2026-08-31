"""nts.arc.diagnose.performance.responsetime.aggregate.logfile.PerformanceLogKeeper."""
from __future__ import annotations

from nts.arc.diagnose.performance.responsetime.aggregate.logfile.performance_log_directory import (
    PerformanceLogDirectory,
)
from nts.arc.diagnose.performance.responsetime.aggregate.logfile.performance_log_file import (
    PerformanceLogFile,
)


class PerformanceLogKeeper:
    def __init__(self, directory: PerformanceLogDirectory | None = None) -> None:
        self.directory = directory or PerformanceLogDirectory()

    def fileFor(self, name: str) -> PerformanceLogFile:
        self.directory.ensure()
        return PerformanceLogFile(self.directory.resolve(name))

    def write(self, name: str, line: str) -> None:
        self.fileFor(name).append(line)
