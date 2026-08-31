"""nts.arc.layer.ws.preprocess.RequestFilterChain."""
from __future__ import annotations

from typing import Callable, List


class RequestFilterChain:
    def __init__(self, filters: List[Callable] | None = None) -> None:
        self.filters = list(filters or [])
        self._index = 0

    def doFilter(self, request, response) -> None:
        if self._index >= len(self.filters):
            return
        f = self.filters[self._index]
        self._index += 1
        f(request, response, self)
