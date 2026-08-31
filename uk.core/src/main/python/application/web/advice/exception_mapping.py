"""application.web.advice — exception → HTTP body mapping helper."""
from __future__ import annotations

from typing import Any

from nts.arc.error import BundledBusinessException, BusinessException
from nts.arc.layer.dom.errors import DomainError


def errorBody(code: str, message: str, **extra: Any) -> dict[str, Any]:
    body: dict[str, Any] = {"code": code, "message": message}
    body.update(extra)
    return body


def mapException(exc: BaseException) -> tuple[int, dict[str, Any]]:
    """
    Map platform/domain exceptions to (status, json body).
    Parity spirit of application.web.advice.WebExceptionHandler.
    """
    if isinstance(exc, BundledBusinessException):
        return 400, errorBody(
            exc.code,
            exc.getMessage(),
            errors=[
                errorBody(e.code, e.getMessage(), messageId=e.getMessageId(), parameters=e.getParameters())
                for e in exc.errors
            ],
        )
    if isinstance(exc, BusinessException):
        return 400, errorBody(
            exc.code,
            exc.getMessage(),
            messageId=exc.getMessageId(),
            parameters=exc.getParameters(),
            supplements=exc.supplements,
        )
    if isinstance(exc, DomainError):
        return 422, errorBody(exc.code, exc.message)
    return 500, errorBody("SERVER_ERROR", str(exc) or type(exc).__name__)
