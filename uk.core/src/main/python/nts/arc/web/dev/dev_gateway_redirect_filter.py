"""nts.arc.web.dev.DevGatewayRedirectFilter — Django-friendly gateway redirect middleware."""
from __future__ import annotations

import os
import re
from typing import Any, Callable, Optional
from urllib.parse import urlencode


class DevGatewayRedirectFilter:
    """
    Java OncePerRequestFilter: when arc.dev.proxy.enabled, redirect GET/HEAD
    /view/** and /common/** to the local FE gateway proxy port.
    """

    def __init__(self, proxyPort: int | None = None, enabled: bool | None = None) -> None:
        env_enabled = os.environ.get("ARC_DEV_PROXY_ENABLED", "").lower() in (
            "1",
            "true",
            "yes",
        )
        self.enabled = env_enabled if enabled is None else enabled
        port_raw = os.environ.get("ARC_DEV_PROXY_PORT", "5173")
        self.proxyPort = int(proxyPort if proxyPort is not None else port_raw)

    @staticmethod
    def normalizeGatewayViewPath(uri: Optional[str]) -> str:
        if uri is None or not str(uri).strip():
            return "/"
        path = str(uri)
        if path.endswith(".html") or path.endswith(".xhtml"):
            path = re.sub(r"\.(html|xhtml)$", "", path)
        if "/view/" in path and not DevGatewayRedirectFilter.hasFileExtension(path) and not path.endswith("/"):
            path = f"{path}/"
        return path

    @staticmethod
    def shouldRedirect(method: str, path: Optional[str]) -> bool:
        m = (method or "").upper()
        if m not in ("GET", "HEAD"):
            return False
        if path is None or not str(path).strip():
            return False
        p = str(path)
        if "/webapi/" in p or p.startswith("/actuator"):
            return False
        if p.startswith("/view/") or p.startswith("/common/"):
            return True
        return "/view/" in p

    @staticmethod
    def hasFileExtension(path: str) -> bool:
        last_segment = path[path.rfind("/") + 1 :]
        return "." in last_segment

    def buildRedirectTarget(self, host: str, request_uri: str, query: Optional[str] = None) -> str:
        path = self.normalizeGatewayViewPath(request_uri)
        target = f"http://{host}:{self.proxyPort}{path}"
        if query:
            target = f"{target}?{query}"
        return target

    def process_request(self, request: Any) -> Optional[str]:
        """Return Location header value when redirect applies; else None."""
        if not self.enabled:
            return None
        method = getattr(request, "method", "GET")
        path = getattr(request, "path", None) or getattr(request, "path_info", None)
        if not self.shouldRedirect(method, path):
            return None
        host = getattr(request, "get_host", lambda: "localhost")()
        if ":" in host:
            host = host.split(":", 1)[0]
        query = getattr(request, "META", {}).get("QUERY_STRING") or getattr(
            request, "query_string", b""
        )
        if isinstance(query, bytes):
            query = query.decode("utf-8", errors="replace")
        return self.buildRedirectTarget(host, str(path), query or None)

    def __call__(self, get_response: Callable) -> Callable:
        """Django middleware factory style."""

        def middleware(request: Any):
            location = self.process_request(request)
            if location:
                from django.http import HttpResponseRedirect

                return HttpResponseRedirect(location)
            return get_response(request)

        return middleware
