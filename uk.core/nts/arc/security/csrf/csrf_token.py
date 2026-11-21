"""nts.arc.security.csrf.CsrfToken."""
from __future__ import annotations

import base64
import secrets
from typing import Any

from nts.arc.scoped.request.request_context_provider import RequestContextProvider
from nts.arc.scoped.session.session_context_provider import SessionContextProvider


class CsrfToken:
    HTTP_HEADER_NAME = "X-CSRF-TOKEN"
    COOKIE_NAME = "nts.arc.CSRF_TOKEN"
    SESSION_KEY = "CsrfToken.TOKEN_SESSION_KEY"
    PUBLISHED_REQUEST_KEY = "CsrfProtecter.PUBLISHED_REQUEST_KEY"
    TOKEN_LENGTH = 32

    @staticmethod
    def loggedIn() -> None:
        CsrfToken.setToSession(CsrfToken.generateNewToken())
        RequestContextProvider.get().put(CsrfToken.PUBLISHED_REQUEST_KEY, True)

    @staticmethod
    def getFromSession() -> str | None:
        return SessionContextProvider.get().get(CsrfToken.SESSION_KEY)

    @staticmethod
    def isPublishedOnCurrentRequest() -> bool:
        value = RequestContextProvider.get().get(CsrfToken.PUBLISHED_REQUEST_KEY)
        return bool(value)

    @staticmethod
    def validate(request: Any) -> bool:
        headers = getattr(request, "headers", None)
        token_on_request = None
        if headers is not None and hasattr(headers, "get"):
            token_on_request = headers.get(CsrfToken.HTTP_HEADER_NAME)
        else:
            get_header = getattr(request, "getHeader", None) or getattr(request, "get_header", None)
            if callable(get_header):
                token_on_request = get_header(CsrfToken.HTTP_HEADER_NAME)
        session_token = CsrfToken.getFromSession()
        return token_on_request is not None and token_on_request == session_token

    @staticmethod
    def generateNewToken() -> str:
        token = secrets.token_bytes(CsrfToken.TOKEN_LENGTH)
        return base64.b64encode(token).decode("ascii")

    @staticmethod
    def setToSession(token: str) -> None:
        SessionContextProvider.get().put(CsrfToken.SESSION_KEY, token)

