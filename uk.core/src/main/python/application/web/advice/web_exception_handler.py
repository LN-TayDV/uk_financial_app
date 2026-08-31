"""application.web.advice.WebExceptionHandler — Java path parity helpers."""
from __future__ import annotations

from typing import Any

from application.web.advice.arc_server_error_problem_details import ArcServerErrorProblemDetails
from application.web.advice.exception_mapping import errorBody, mapException


class WebExceptionHandler:
    """Thin helper — Django routers can call ``handle`` / ``to_body``."""

    def __init__(self, problem_details_enabled: bool = False) -> None:
        self.problem_details_enabled = problem_details_enabled

    def handle(self, exc: BaseException, *, accept: str | None = None) -> tuple[int, dict[str, Any]]:
        status, body = mapException(exc)
        if self.problem_details_enabled and accept and "application/problem+json" in accept:
            return status, ArcServerErrorProblemDetails.fromError(
                {
                    "responseStatus": status,
                    "errorMessage": body.get("message", ""),
                    "isBusinessException": status < 500,
                    **body,
                }
            )
        return status, body

    def toBody(self, exc: BaseException) -> dict[str, Any]:
        _, body = self.handle(exc)
        return body


__all__ = ["WebExceptionHandler", "error_body", "map_exception"]
