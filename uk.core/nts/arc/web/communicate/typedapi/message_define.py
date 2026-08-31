"""nts.arc.web.communicate.typedapi.MessageDefine."""
from __future__ import annotations

from typing import Generic, TypeVar

from nts.arc.web.communicate.typedapi.entity_define import EntityDefine, ParseResult

E = TypeVar("E")


class MessageDefine(Generic[E]):
    def __init__(self, entity: EntityDefine[E]) -> None:
        self._entity = entity

    def getEntity(self) -> EntityDefine[E]:
        return self._entity

    @property
    def entity(self) -> EntityDefine[E]:
        return self._entity

    def parseStringEntity(self, entityString: str) -> ParseResult[E]:
        return self._entity.parseStringEntity(entityString)
