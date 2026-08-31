"""nts.arc.diagnose.observability.ArcObservabilityFilter."""
from __future__ import annotations

import time
from typing import Any

from nts.arc.diagnose.observability.arc_request_mdc_support import ArcRequestMdcSupport
from nts.arc.diagnose.observability.http_request_metrics_recorder import HttpRequestMetricsRecorder
from nts.arc.diagnose.observability.request_logger import logRequest

_RECORDER = HttpRequestMetricsRecorder()


class ArcObservabilityFilter:
    def __init__(self, get_response=None, recorder: HttpRequestMetricsRecorder | None = None) -> None:
        self.get_response = get_response
        self.recorder = recorder or _RECORDER

    def __call__(self, request: Any):
        ArcRequestMdcSupport.putFromRequest(request)
        started = time.perf_counter()
        status = 200
        try:
            if self.get_response is None:
                return None
            response = self.get_response(request)
            status = getattr(response, "status_code", 200)
            return response
        finally:
            duration_ms = (time.perf_counter() - started) * 1000
            self.recorder.record(request, status=status, duration_ms=duration_ms)
            method = getattr(request, "method", "GET") or "GET"
            path = getattr(request, "path", "/") or "/"
            logRequest(method, path, status=status, duration_ms=duration_ms)
            ArcRequestMdcSupport.clear()
