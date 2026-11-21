"""nts.arc.diagnose.performance.responsetime.aggregate.RequestTarget."""
from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class RequestTarget:
    path: str
    method: str = "GET"

    def key(self) -> str:
        return f"{self.method}:{self.path}"
