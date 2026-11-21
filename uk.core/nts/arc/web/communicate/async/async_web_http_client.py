"""nts.arc.web.communicate.async.AsyncWebHttpClient."""
from __future__ import annotations

from typing import TypeVar

from nts.arc.web.communicate.
async.async_typed_communication import AsyncTypedCommunication
from nts.arc.web.communicate.session_cookie_store import SessionCookieStore
from nts.arc.web.communicate.typedapi.typed_communication import TypedCommunication
from nts.arc.web.communicate.typedapi.typed_web_api import TypedWebAPI
from nts.arc.web.communicate.web_http_client import WebHttpClient

Q = TypeVar("Q")
S = TypeVar("S")


class AsyncWebHttpClient(WebHttpClient):
    def __init__(self, core: WebHttpClient) -> None:
        self.core = core

    def getHttpClient(self):
        return self.core.getHttpClient()

    def getCookieStore(self) -> SessionCookieStore:
        return self.core.getCookieStore()

    def createCommunicationFor(self, api: TypedWebAPI[Q, S]) -> TypedCommunication[Q, S]:
        return AsyncTypedCommunication()
