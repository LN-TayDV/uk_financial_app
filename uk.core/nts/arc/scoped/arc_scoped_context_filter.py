"""nts.arc.scoped.ArcScopedContextFilter — bind request/session into ArcScopedValues."""
from __future__ import annotations

from typing import Any, Callable

from nts.arc.context.app_context import AppContext
from nts.arc.scoped.arc_scoped_values import ArcScopedValues
from nts.arc.scoped.request.cdi.cdi_request_context import CdiRequestContext
from nts.arc.scoped.request.request_context_provider import RequestContextProvider
from nts.arc.scoped.session.cdi.cdi_session_context import CdiSessionContext
from nts.arc.scoped.session.session_context_provider import SessionContextProvider


class ArcScopedContextFilter:
    """
    Java filter order: ArcWebFilterOrder.SCOPED_CONTEXT = 2
    (after WebAppRouting=0, AppContext=1).
    """

    FILTER_ORDER = 2

    def __init__(self, get_response: Callable[[Any], Any] | None = None) -> None:
        self.get_response = get_response

    def __call__(self, request: Any) -> Any:
        if self.get_response is None:
            raise RuntimeError("ArcScopedContextFilter requires get_response")
        return self.process(request, self.get_response)

    def process(self, request: Any, nextHandler: Callable[[Any], Any]) -> Any:
        request_context = RequestContextProvider.requestBeanOrNull()
        session_context = SessionContextProvider.sessionBeanOrNull()

        if request_context is None and session_context is None:
            # Ensure beans exist for the duration of the request (no real CDI).
            request_context = CdiRequestContext()
            session_context = CdiSessionContext()
            RequestContextProvider.bindRequestBean(request_context)
            SessionContextProvider.bindSessionBean(session_context)

        from nts.arc.web.app.web_app_context import WebAppContext

        return ArcScopedValues.callWith(
            request_context,
            session_context,
            AppContext.user(),
            WebAppContext.current(),
            lambda: nextHandler(request),
        )
