"""nts.arc.layer.ws.preprocess.RequestPreProcessor."""
from __future__ import annotations

from typing import Any, Callable, Optional


class RequestPreProcessor:
    def __init__(self, filter_map=None) -> None:
        self.filter_map = filter_map

    def process(self, request, response, chain: Optional[Callable] = None) -> Any:
        if self.filter_map is not None and hasattr(self.filter_map, "filtersFor"):
            for f in self.filter_map.filtersFor(request):
                f(request, response)
        if chain is not None:
            return chain(request, response)
        return None
