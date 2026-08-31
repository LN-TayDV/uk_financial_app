"""nts.arc.layer.ws.exception — Web API error payloads (Java parity)."""
from __future__ import annotations

from typing import Any

from nts.arc.layer.ws.exception.bundled_server_business_error import BundledServerBusinessError
from nts.arc.layer.ws.exception.dead_lock_error import DeadLockError
from nts.arc.layer.ws.exception.not_found_exception import NotFoundException
from nts.arc.layer.ws.exception.optimistic_lock_error import OptimisticLockError
from nts.arc.layer.ws.exception.server_business_error import ServerBusinessError
from nts.arc.layer.ws.exception.server_error import ServerError
from nts.arc.layer.ws.exception.web_api_error import WebApiError

__all__ = [
    "BundledServerBusinessError",
    "DeadLockError",
    "NotFoundException",
    "OptimisticLockError",
    "ServerBusinessError",
    "ServerError",
    "WebApiError",
    "error_body",
]


def errorBody(code: str, message: str, **extra: Any) -> dict[str, Any]:
    body: dict[str, Any] = {"code": code, "message": message}
    body.update(extra)
    return body
