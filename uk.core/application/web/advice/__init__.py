"""application.web.advice."""
from __future__ import annotations

from application.web.advice.arc_server_error_problem_details import ArcServerErrorProblemDetails
from application.web.advice.exception_mapping import errorBody, mapException
from application.web.advice.web_exception_handler import WebExceptionHandler

__all__ = [
    "ArcServerErrorProblemDetails",
    "WebExceptionHandler",
    "error_body",
    "map_exception",
]
