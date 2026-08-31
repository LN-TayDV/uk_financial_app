"""nts.arc.diagnose.performance.responsetime.aggregate.ResponseTimeAggregateFilter."""
from __future__ import annotations

from typing import Any

from nts.arc.diagnose.performance.responsetime.aggregate.request_target import RequestTarget
from nts.arc.diagnose.performance.responsetime.aggregate.response_time import ResponseTime
from nts.arc.diagnose.performance.responsetime.aggregate.response_time_collector import (
    ResponseTimeCollector,
)

_COLLECTOR = ResponseTimeCollector()


class ResponseTimeAggregateFilter:
    def __init__(self, get_response=None, collector: ResponseTimeCollector | None = None) -> None:
        self.get_response = get_response
        self.collector = collector or _COLLECTOR

    def __call__(self, request: Any):
        started = ResponseTime.startNow(getattr(request, "program_id", "") or "")
        try:
            if self.get_response is None:
                return None
            return self.get_response(request)
        finally:
            rt = started.endNow()
            self.collector.collect(rt)
            _ = RequestTarget(path=getattr(request, "path", "/") or "/")
