"""nts.arc.security.csrf.CsrfProtectionFilter — default NoCheck (never required)."""
from __future__ import annotations

from typing import Any, Callable

from nts.arc.security.csrf.csrf_token import CsrfToken
from nts.arc.security.csrf.internal.no_check import NoCheck
from nts.arc.security.csrf.paths_to_check_csrf import PathsToCheckCsrf, PathsToCheckCsrfBase

# Java ArcWebFilterOrder.CSRF = 5
FILTER_ORDER = 5


class CsrfProtectionFilter:
    SECONDS_TO_EXPIRE_TOKEN_COOKIE = 60
    FILTER_ORDER = FILTER_ORDER

    def __init__(
        self,
        paths_to_check_csrf: PathsToCheckCsrf | PathsToCheckCsrfBase | None = None,
        get_response: Callable[[Any], Any] | None = None,
    ) -> None:
        self.paths_to_check_csrf = paths_to_check_csrf or NoCheck()
        self.get_response = get_response

    def __call__(self, request: Any) -> Any:
        if self.get_response is None:
            raise RuntimeError("CsrfProtectionFilter requires get_response")
        return self.process(request, self.get_response)

    def process(self, request: Any, nextHandler: Callable[[Any], Any]) -> Any:
        is_check_required = self.paths_to_check_csrf.isCheckRequired(request)
        is_invalid_token = not CsrfToken.validate(request)
        if is_check_required and is_invalid_token:
            return self.buildResponseCsrfError()

        response = nextHandler(request)

        if CsrfToken.isPublishedOnCurrentRequest():
            # Attach cookie hint for ASGI/Django adapters (no servlet Cookie API).
            if hasattr(response, "set_cookie"):
                response.set_cookie(
                    CsrfToken.COOKIE_NAME,
                    CsrfToken.getFromSession() or "",
                    max_age=self.SECONDS_TO_EXPIRE_TOKEN_COOKIE,
                    path="/",
                )
            else:
                request.arc_csrf_cookie = {
                    "name": CsrfToken.COOKIE_NAME,
                    "value": CsrfToken.getFromSession(),
                    "max_age": self.SECONDS_TO_EXPIRE_TOKEN_COOKIE,
                    "path": "/",
                }
        return response

    def buildResponseCsrfError(self) -> dict[str, Any]:
        return {"status": 401, "body": {"csrfError": True}}

