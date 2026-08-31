"""nts.arc.layer.ws.preprocess.filters.RequestPerformanceDiagnose."""
from __future__ import annotations

import time


class RequestPerformanceDiagnose:
    def __init__(self, threshold_ms: float = 1000.0) -> None:
        self.threshold_ms = threshold_ms

    def __call__(self, request, response, chain=None):
        start = time.perf_counter()
        try:
            if chain is not None:
                return chain.doFilter(request, response) if hasattr(chain, "doFilter") else chain(request, response)
        finally:
            elapsed_ms = (time.perf_counter() - start) * 1000
            if elapsed_ms >= self.threshold_ms:
                path = getattr(request, "path", "?")
                print(f"[RequestPerformanceDiagnose] {path} took {elapsed_ms:.1f}ms")
