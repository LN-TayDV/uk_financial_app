"""nts.arc.web.communicate.typedapi.ResponseDefine."""
from __future__ import annotations

from typing import Any, Generic, TypeVar

from nts.arc.web.communicate.http_status_code import HttpStatusCode
from nts.arc.web.communicate.typedapi.entity_define import EntityDefine
from nts.arc.web.communicate.typedapi.message_define import MessageDefine

E = TypeVar("E")


class ResponseDefine(MessageDefine[E], Generic[E]):
    def __init__(self, entityDefine: EntityDefine[E]) -> None:
        super().__init__(entityDefine)
        self._expectedStatusCode: str = HttpStatusCode.acceptAny()

    def getExpectedStatusCode(self) -> str:
        return self._expectedStatusCode

    @staticmethod
    def create(entityDefine: EntityDefine[E]) -> ResponseDefine[E]:
        return ResponseDefine(entityDefine)

    @staticmethod
    def json(entityClass: type[E]) -> ResponseDefine[E]:
        return ResponseDefine.create(EntityDefine.json(entityClass))

    @staticmethod
    def noEntity() -> ResponseDefine[Any]:
        return ResponseDefine.create(EntityDefine.none())

    def expectedStatusCode(self, code: str) -> ResponseDefine[E]:
        self._expectedStatusCode = code
        return self

    def matchesStatusCode(self, actualCode: int) -> bool:
        return HttpStatusCode.matchesCodes(self._expectedStatusCode, str(actualCode))
