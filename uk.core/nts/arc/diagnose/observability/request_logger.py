"""nts.arc.diagnose.observability — simple request logger helper."""
from __future__ import annotations

import logging
import time
from contextlib import contextmanager
from typing import Any, Iterator


def getLogger(name: str = "nts.arc.diagnose.observability") -> logging.Logger:
    return logging.getLogger(name)


def logRequest(
    method: str,
    path: str,
    *,
    status: int | None = None,
    duration_ms: float | None = None,
    extra: dict[str, Any] | None = None,
    logger: logging.Logger | None = None,
) -> None:
    log = logger or getLogger()
    payload = {
        "method": method,
        "path": path,
        "status": status,
        "duration_ms": duration_ms,
    }
    if extra:
        payload.update(extra)
    log.info("request %s %s status=%s duration_ms=%s", method, path, status, duration_ms, extra=payload)


@contextmanager
def timedRequest(
    method: str,
    path: str,
    *,
    logger: logging.Logger | None = None,
    extra: dict[str, Any] | None = None,
) -> Iterator[dict[str, Any]]:
    """Context manager that records elapsed ms and logs on exit."""
    state: dict[str, Any] = {"status": None, "extra": dict(extra or {})}
    started = time.perf_counter()
    try:
        yield state
    finally:
        duration_ms = (time.perf_counter() - started) * 1000.0
        logRequest(
            method,
            path,
            status=state.get("status"),
            duration_ms=duration_ms,
            extra=state.get("extra"),
            logger=logger,
        )
