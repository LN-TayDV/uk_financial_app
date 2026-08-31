"""nts.arc.web.communicate.SessionCookieStore."""
from __future__ import annotations

from http.cookiejar import CookieJar
from typing import Optional
from urllib.request import HTTPCookieProcessor


class SessionCookieStore:
    def __init__(self) -> None:
        self._jar = CookieJar()
        self._cookies: dict[str, str] = {}

    @staticmethod
    def createNew() -> SessionCookieStore:
        return SessionCookieStore()

    def put(self, name: str, value: str) -> None:
        self._cookies[name] = value

    def get(self, name: str) -> Optional[str]:
        return self._cookies.get(name)

    def clear(self) -> None:
        self._cookies.clear()

    def asHeader(self) -> str:
        return "; ".join(f"{k}={v}" for k, v in self._cookies.items())

    def jar(self) -> CookieJar:
        return self._jar

    def getCookieManager(self) -> CookieJar:
        """Java: getCookieManager() — return cookie jar used by HTTP client."""
        return self._jar

    def getCookieProcessor(self) -> HTTPCookieProcessor:
        return HTTPCookieProcessor(self._jar)
