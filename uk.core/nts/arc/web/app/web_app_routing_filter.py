"""nts.arc.web.app.WebAppRoutingFilter — path resolve + webapi prefix strip."""
from __future__ import annotations

import re
from typing import Any, Callable

from nts.arc.web.app.resolved_web_app_request import ResolvedWebAppRequest
from nts.arc.web.app.web_app_context import WebAppContext
from nts.arc.web.app.web_app_path_request_wrapper import WebAppPathRequestWrapper
from nts.arc.web.app.web_app_request_parser import WebAppRequestParser
from nts.arc.web.app.web_app_route_type import WebAppRouteType
from nts.arc.web.app.web_apps import WebApps

# Java ArcWebFilterOrder.WEB_APP_ROUTING = 0 (first arc filter).
FILTER_ORDER = 0

_WEBAPI_PREFIX = re.compile(r"^/([^/]+)/webapi(/.*)?$")


class WebAppRoutingFilter:
    """
    Filter order (Java ``ArcWebFilterOrder``):
      0 WEB_APP_ROUTING  — this filter
      1 APP_CONTEXT
      2 SCOPED_CONTEXT
      3 OBSERVABILITY
      4 REQUEST_PREPROCESSOR
      5 CSRF
      6 SUB_SESSION
      7 RESPONSE_TIME

    For WEBAPI routes, wraps the request so servlet/path becomes ``apiServletPath``
    (strips ``/{webAppName}/webapi`` prefix), matching Java ``WebAppPathRequestWrapper``.
    """

    FILTER_ORDER = FILTER_ORDER

    def __init__(
        self,
        parser: WebAppRequestParser | None = None,
        get_response: Callable[[Any], Any] | None = None,
    ) -> None:
        self.parser = parser or WebAppRequestParser()
        self.get_response = get_response

    def __call__(self, request: Any) -> Any:
        if self.get_response is None:
            raise RuntimeError("WebAppRoutingFilter requires get_response")
        return self.process(request, self.get_response)

    def process(self, request: Any, nextHandler: Callable[[Any], Any]) -> Any:
        resolved = self.parser.parse(request)
        if resolved is None:
            return nextHandler(request)

        def _inner() -> Any:
            return self._route(request, nextHandler, resolved)

        return WebAppContext.callWith(resolved, _inner)

    def _route(
        self,
        request: Any,
        nextHandler: Callable[[Any], Any],
        web_app_request: ResolvedWebAppRequest,
    ) -> Any:
        if web_app_request.route_type is None:
            return nextHandler(request)
        if web_app_request.route_type is WebAppRouteType.WEBAPI:
            wrapped = WebAppPathRequestWrapper.rewrite(
                request, web_app_request.api_servlet_path or "/"
            )
            request.arc_servlet_path = wrapped.servlet_path
            request.arc_web_app = web_app_request
            return nextHandler(request)
        # VIEW — Python stack typically serves SPA separately; expose resolved path.
        request.arc_view_resource_path = web_app_request.view_resource_path
        request.arc_web_app = web_app_request
        return nextHandler(request)

    @staticmethod
    def stripWebapiPrefix(path: str) -> str | None:
        """
        Strip ``/{webAppName}/webapi`` when ``webAppName`` is a known WebApps name.

        ``/nts.uk.fn.web/webapi/foo/bar`` → ``/foo/bar``
        ``/nts.uk.fn.web/webapi`` → ``/``
        Unknown webapp or non-webapi path → ``None``.
        """
        if path is None:
            return None
        match = _WEBAPI_PREFIX.match(path)
        if not match:
            return None
        web_app_name = match.group(1)
        if WebApps.fromName(web_app_name) is None:
            return None
        remainder = match.group(2)
        return "/" if not remainder else remainder

    @staticmethod
    def resolveWebAppFromPath(path: str) -> ResolvedWebAppRequest | None:
        return WebAppRequestParser().parsePath(path)
