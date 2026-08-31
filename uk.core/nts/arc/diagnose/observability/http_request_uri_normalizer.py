"""nts.arc.diagnose.observability.HttpRequestUriNormalizer."""
from __future__ import annotations

import re
from typing import Any

_UUID_SEGMENT = re.compile(
    r"/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}"
)
_NUMERIC_SEGMENT = re.compile(r"/\d+")


class HttpRequestUriNormalizer:
    def __init__(self) -> None:
        raise TypeError("HttpRequestUriNormalizer is static")

    @staticmethod
    def normalize(request: Any) -> str:
        path = getattr(request, "path", None) or getattr(request, "requestURI", None) or "/"
        if callable(path):
            path = path()
        path = str(path)
        web_api_index = path.find("/webapi/")
        if web_api_index >= 0:
            path = path[web_api_index:]
        elif path.startswith("/actuator"):
            return path
        path = _UUID_SEGMENT.sub("/{id}", path)
        path = _NUMERIC_SEGMENT.sub("/{id}", path)
        return path if path else "/"
