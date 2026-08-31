"""nts.arc.web.URLEncode."""
from __future__ import annotations

from urllib.parse import quote


class URLEncode:
    @staticmethod
    def encodeAsUtf8(source: str) -> str:
        return quote(source, safe="")
