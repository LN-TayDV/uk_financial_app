"""nts.arc.diagnose.performance.responsetime.aggregate.ResponseTime."""
from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime


class ResponseTime:
    def __init__(self, start: datetime, end: datetime, caller_program_id: str) -> None:
        self.start = start
        self.end = end
        self.callerProgramId = caller_program_id

    @staticmethod
    def startNow(caller_program_id: str) -> "ResponseTime.Started":  # noqa: N802
        return ResponseTime.Started(datetime.now(), caller_program_id)


    def milliseconds(self) -> int:
        return int((self.end - self.start).total_seconds() * 1000)

    @dataclass(frozen=True, slots=True)
    class Started:
        start: datetime
        callerProgramId: str

        def endNow(self) -> "ResponseTime":  # noqa: N802
            return ResponseTime(self.start, datetime.now(), self.callerProgramId)

