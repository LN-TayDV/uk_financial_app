"""nts.arc.web.app.WebAppRequestParser."""
from __future__ import annotations

import re
from typing import Any, Mapping

from nts.arc.context.app_context_keys import AppContextKeys
from nts.arc.web.app.resolved_web_app_request import ResolvedWebAppRequest
from nts.arc.web.app.web_app_view_path_resolver import WebAppViewPathResolver
from nts.arc.web.app.web_apps import WebApps

_ROUTE_PATTERN = re.compile(r"^/([^/]+)/(webapi|view|i18n)(/.*)?$")


class WebAppRequestParser:
    def __init__(
        self,
        view_path_resolver: WebAppViewPathResolver | None = None,
        default_web_app_id: str = "fn",
    ) -> None:
        WebApps.require(default_web_app_id)
        self.view_path_resolver = view_path_resolver or WebAppViewPathResolver()

    @staticmethod
    def stripContextPath(request_uri: str, context_path: str) -> str:
        if not context_path:
            return request_uri
        if request_uri.startswith(context_path):
            return request_uri[len(context_path) :]
        return request_uri

    def parse(self, request: Any) -> ResolvedWebAppRequest | None:
        context_path = ""
        if hasattr(request, "getContextPath"):
            context_path = request.getContextPath() or ""
        elif hasattr(request, "context_path"):
            context_path = request.context_path or ""

        uri = getattr(request, "path", None) or getattr(request, "path_info", None)
        if uri is None:
            get_uri = getattr(request, "getRequestURI", None)
            uri = get_uri() if callable(get_uri) else getattr(request, "request_uri", "") or ""
        uri = self.stripContextPath(str(uri), context_path)

        match = _ROUTE_PATTERN.match(uri)
        if match:
            return self._parseRoutedRequest(match)

        return self._parseFromHeader(request)

    def parsePath(self, path: str) -> ResolvedWebAppRequest | None:
        match = _ROUTE_PATTERN.match(path)
        if not match:
            return None
        return self._parseRoutedRequest(match)

    def _parseRoutedRequest(self, match: re.Match[str]) -> ResolvedWebAppRequest | None:
        web_app_name = match.group(1)
        route_segment = match.group(2)
        remainder = match.group(3) or ""

        app_id = WebApps.fromName(web_app_name)
        if app_id is None:
            return None

        if route_segment == "webapi":
            api_path = "/" if not remainder else remainder
            return ResolvedWebAppRequest.webApi(app_id, web_app_name, api_path)
        if route_segment == "i18n":
            api_path = f"/i18n{remainder}"
            return ResolvedWebAppRequest.webApi(app_id, web_app_name, api_path)
        if route_segment == "view":
            return ResolvedWebAppRequest.view(
                app_id, web_app_name, self.view_path_resolver.resolve(app_id, remainder)
            )
        raise IllegalStateError(f"Unexpected route: {route_segment}")

    def _parseFromHeader(self, request: Any) -> ResolvedWebAppRequest | None:
        header_app_id = None
        headers = getattr(request, "headers", None)
        if isinstance(headers, Mapping) or hasattr(headers, "get"):
            header_app_id = headers.get(AppContextKeys.HEADER_WEB_APP_ID)  # type: ignore[union-attr]
        else:
            get_header = getattr(request, "getHeader", None) or getattr(request, "get_header", None)
            if callable(get_header):
                header_app_id = get_header(AppContextKeys.HEADER_WEB_APP_ID)

        if header_app_id is None or not str(header_app_id).strip():
            return None
        app_id = WebApps.fromId(str(header_app_id))
        if app_id is None:
            return None
        return ResolvedWebAppRequest.headerOnly(app_id, WebApps.nameOf(app_id))


class IllegalStateError(RuntimeError):
    pass
