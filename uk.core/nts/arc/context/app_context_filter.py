"""nts.arc.context.AppContextFilter — bind resolved UserContext for a request."""
from __future__ import annotations

from typing import Any, Callable
from uuid import uuid4

from nts.arc.context.app_context import (
    AppContext,
    BoundAppContext,
    CompanyContext,
    clearContext,
    setContext,
)
from nts.arc.context.app_context_resolver import AppContextResolver


class AppContextFilter:
    """Java: OncePerRequestFilter wrapping AppContext.callWith(resolve(request), …)."""

    def __init__(self, get_response: Callable[[Any], Any] | None = None) -> None:
        self.get_response = get_response

    def __call__(self, request: Any) -> Any:
        if self.get_response is None:
            raise RuntimeError("AppContextFilter requires get_response (Django middleware)")
        return self.process(request, self.get_response)

    def process(self, request: Any, nextHandler: Callable[[Any], Any]) -> Any:
        user = AppContextResolver.resolve(request)
        company_id = user.company_id if user.logged_in else (
            getattr(request, "headers", {}).get("X-Company-Id")
            if hasattr(getattr(request, "headers", None), "get")
            else None
        )

        def _inner() -> Any:
            bound = BoundAppContext(
                user=user,
                company=CompanyContext(
                    company_id=company_id or user.company_id,
                    org_tax_id=company_id or user.company_id,
                ),
                request_id=str(uuid4()),
                language=user.language_id or "vi",
            )
            token = setContext(bound)
            request.company_id = bound.company.company_id
            request.employee_code = user.employee_code
            request.arc_logged_in = user.logged_in
            request.is_guest = not user.logged_in
            request.uk_context = bound
            try:
                return nextHandler(request)
            finally:
                clearContext(token)

        return AppContext.callWith(user, _inner)
