"""nts.arc.layer.ws.preprocess.RequestFilterMap."""
from __future__ import annotations

from typing import Callable, List


class RequestFilterMap:
    def __init__(self) -> None:
        self._mappings: list = []

    def add(self, mapping) -> None:
        self._mappings.append(mapping)

    def filtersFor(self, request) -> List[Callable]:
        path = getattr(request, "path", None) or getattr(request, "url", "") or ""
        out: List[Callable] = []
        for m in self._mappings:
            if hasattr(m, "matches") and m.matches(path):
                out.append(m.filter)
            elif hasattr(m, "pattern") and str(path).startswith(str(m.pattern)):
                out.append(m.filter)
        return out
