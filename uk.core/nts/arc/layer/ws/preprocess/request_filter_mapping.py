"""nts.arc.layer.ws.preprocess.RequestFilterMapping."""
from __future__ import annotations

from typing import Callable


class RequestFilterMapping:
    def __init__(self, pattern: str, filter: Callable) -> None:
        self.pattern = pattern
        self.filter = filter

    def matches(self, path: str) -> bool:
        if self.pattern.endswith("*"):
            return str(path).startswith(self.pattern[:-1])
        return str(path) == self.pattern or str(path).startswith(self.pattern)
