"""nts.arc.web.communicate.typedapi.RequestDefine."""
from __future__ import annotations

from typing import Any, Generic, TypeVar
from urllib.request import Request

from nts.arc.web.communicate.http_method import HttpMethod
from nts.arc.web.communicate.typedapi.entity_define import EntityDefine
from nts.arc.web.communicate.typedapi.message_define import MessageDefine

E = TypeVar("E")


class RequestDefine(MessageDefine[E], Generic[E]):
    def __init__(self, entityDefine: EntityDefine[E], method: HttpMethod) -> None:
        super().__init__(entityDefine)
        self._method = method
        self.customHeaders: dict[str, str] = {}

    @property
    def method(self) -> HttpMethod:
        return self._method

    def getMethod(self) -> HttpMethod:
        return self._method

    @staticmethod
    def create(entityDefine: EntityDefine[E], method: HttpMethod) -> RequestDefine[E]:
        return RequestDefine(entityDefine, method)

    @staticmethod
    def json(entityClass: type[E], method: HttpMethod) -> RequestDefine[E]:
        return RequestDefine.create(EntityDefine.json(entityClass), method)

    @staticmethod
    def noEntity(method: HttpMethod) -> RequestDefine[Any]:
        return RequestDefine.create(EntityDefine.none(), method)

    def charset(self, charset: str) -> RequestDefine[E]:
        self.getEntity().setCharset(charset)
        return self

    def customHeader(self, name: str, value: str) -> RequestDefine[E]:
        self.customHeaders[name] = value
        return self

    def buildRequest(self, uri: str, requestEntity: E | None = None) -> Request:
        builder: dict[str, Any] = {"uri": uri, "headers": dict(self.customHeaders)}
        if requestEntity is None:
            self.getEntity().applyMethod(builder, self._method)
        else:
            self.getEntity().applyMethodWithBody(builder, self._method, requestEntity)
        headers = dict(builder.get("headers") or {})
        return Request(
            url=str(uri),
            data=builder.get("body"),
            headers=headers,
            method=builder.get("method") or self._method.value,
        )
