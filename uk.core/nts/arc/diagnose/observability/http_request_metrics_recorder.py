"""nts.arc.diagnose.observability.HttpRequestMetricsRecorder — thin metrics shell."""
from __future__ import annotations

from typing import Any

from nts.arc.diagnose.observability.http_request_uri_normalizer import HttpRequestUriNormalizer


class HttpRequestMetricsRecorder:
    def __init__(self) -> None:
        self._counts: dict[str, int] = {}

    def record(self, request: Any, status: int = 200, duration_ms: float = 0.0) -> None:
        uri = HttpRequestUriNormalizer.normalize(request)
        key = f"{uri}:{status}"
        self._counts[key] = self._counts.get(key, 0) + 1

    def counts(self) -> dict[str, int]:
        return dict(self._counts)
