"""application.web.advice.ArcServerErrorProblemDetails — Java path parity helpers."""
from __future__ import annotations

from typing import Any


class ArcServerErrorProblemDetails:
    @staticmethod
    def fromError(error: dict[str, Any] | Any) -> dict[str, Any]:
        """Map a ServerError-like dict/object to problem-details style body."""
        if isinstance(error, dict):
            status = int(error.get("responseStatus") or error.get("status") or 500)
            detail = str(error.get("errorMessage") or error.get("message") or "")
            body: dict[str, Any] = {
                "type": "about:blank",
                "title": _statusTitle(status),
                "status": status,
                "detail": detail,
                "atTime": error.get("atTime"),
                "isBusinessException": bool(error.get("isBusinessException", False)),
            }
            for key in ("messageId", "parameterIds", "supplements", "errors", "optimisticLock", "stackTrace"):
                if key in error:
                    body[key] = error[key]
            return body

        status = int(getattr(error, "responseStatus", getattr(error, "status", 500)))
        detail = str(getattr(error, "errorMessage", getattr(error, "message", "")))
        return {
            "type": "about:blank",
            "title": _statusTitle(status),
            "status": status,
            "detail": detail,
            "isBusinessException": bool(getattr(error, "isBusinessException", False)),
        }

    @staticmethod
    def fromServerError(error: dict[str, Any] | Any) -> dict[str, Any]:
        return ArcServerErrorProblemDetails.fromError(error)


def _statusTitle(status: int) -> str:
    return {
        400: "Bad Request",
        401: "Unauthorized",
        403: "Forbidden",
        404: "Not Found",
        409: "Conflict",
        422: "Unprocessable Entity",
        500: "Internal Server Error",
    }.get(status, "Error")
