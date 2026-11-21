"""nts.arc.web.communicate.DefaultWebHttpClient."""
from __future__ import annotations

from typing import Any, TypeVar
from urllib import request as urlrequest
from urllib.error import HTTPError, URLError

from nts.arc.web.communicate.http_method import HttpMethod
from nts.arc.web.communicate.session_cookie_store import SessionCookieStore
from nts.arc.web.communicate.typedapi.default_typed_communication import DefaultTypedCommunication
from nts.arc.web.communicate.typedapi.typed_communication import TypedCommunication
from nts.arc.web.communicate.typedapi.typed_web_api import TypedWebAPI
from nts.arc.web.communicate.web_http_client import WebHttpClient

Q = TypeVar("Q")
S = TypeVar("S")


class _UrllibHttpClient:
    """Minimal stand-in for java.net.http.HttpClient.send."""

    def __init__(self, cookie_store: SessionCookieStore, timeout: float = 30) -> None:
        self.cookie_store = cookie_store
        self.timeout = timeout

    def send(self, request: urlrequest.Request):
        headers = dict(request.headers or {})
        cookie_header = self.cookie_store.asHeader()
        if cookie_header:
            headers.setdefault("Cookie", cookie_header)
        req = urlrequest.Request(
            url=request.full_url,
            data=request.data,
            headers=headers,
            method=request.get_method(),
        )
        try:
            with urlrequest.urlopen(req, timeout=self.timeout) as resp:
                body = resp.read()
                return type(
                    "HttpResponse",
                    (),
                    {"status": resp.status, "status_code": resp.status, "body": body, "headers": dict(resp.headers)},
                )()
        except HTTPError as e:
            return type(
                "HttpResponse",
                (),
                {
                    "status": e.code,
                    "status_code": e.code,
                    "body": e.read(),
                    "headers": dict(e.headers or {}),
                },
            )()
        except URLError as e:
            raise RuntimeError(str(e.reason)) from e


class DefaultWebHttpClient(WebHttpClient):
    def __init__(self, cookie_store: SessionCookieStore | None = None, base_url: str = "") -> None:
        self.cookie_store = cookie_store or SessionCookieStore.createNew()
        self.base_url = base_url.rstrip("/")
        self.http_client = _UrllibHttpClient(self.cookie_store)

    def getHttpClient(self) -> _UrllibHttpClient:
        return self.http_client

    def getCookieStore(self) -> SessionCookieStore:
        return self.cookie_store

    def createCommunicationFor(self, api: TypedWebAPI[Q, S]) -> TypedCommunication[Q, S]:
        return DefaultTypedCommunication()

    # Legacy convenience used by early ports
    def sendRaw(self, method, url: str, entity: Any = None, **kwargs) -> Any:
        full = url if url.startswith("http") else f"{self.base_url}/{url.lstrip('/')}"
        m = method.value if isinstance(method, HttpMethod) else str(method)
        data = None
        headers = dict(kwargs.get("headers") or {})
        if entity is not None:
            if isinstance(entity, (bytes, bytearray)):
                data = bytes(entity)
            else:
                data = str(entity).encode("utf-8")
                headers.setdefault("Content-Type", "application/json")
        req = urlrequest.Request(full, data=data, headers=headers, method=m)
        return self.http_client.send(req)
