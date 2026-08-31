"""nts.arc.web.communicate.WebHttpClient."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Any, Callable, Generic, TypeVar

from nts.arc.web.communicate.session_cookie_store import SessionCookieStore
from nts.arc.web.communicate.typedapi.typed_communication import TypedCommunication
from nts.arc.web.communicate.typedapi.typed_web_api import TypedWebAPI

Q = TypeVar("Q")
S = TypeVar("S")


class WebHttpClient(ABC):
    @abstractmethod
    def getHttpClient(self) -> Any: ...

    @abstractmethod
    def getCookieStore(self) -> SessionCookieStore: ...

    @abstractmethod
    def createCommunicationFor(self, api: TypedWebAPI[Q, S]) -> TypedCommunication[Q, S]: ...

    def request(
        self,
        api: TypedWebAPI[Q, S],
        communicationBuilder: Callable[[TypedCommunication[Q, S]], None],
    ) -> None:
        communication = self.createCommunicationFor(api)
        communicationBuilder(communication)
        communication.execute(api, self.getHttpClient())

    def fetch(self, api: TypedWebAPI[Any, S], requestEntity: Any = None) -> S:
        response: dict[str, Any] = {"value": None}

        def build(c: TypedCommunication[Any, S]) -> None:
            (
                c.entity(requestEntity)
                .succeeded(lambda r: response.__setitem__("value", r))
                .failed(lambda fc: fc.throwException())
            )

        self.request(api, build)
        return response["value"]
