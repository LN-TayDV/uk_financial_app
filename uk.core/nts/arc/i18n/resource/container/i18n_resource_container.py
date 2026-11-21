"""nts.arc.i18n.resource.container.I18NResourceContainer."""
from __future__ import annotations

from typing import Generic, TypeVar

from nts.arc.i18n.resource.container.i18n_resource_item import I18NResourceItem
from nts.arc.i18n.resource.container.program_resource_item import ProgramResourceItem
from nts.arc.i18n.resource.i18n_resource_type import I18NResourceType
from nts.arc.time.general_date_time import GeneralDateTime

T = TypeVar("T", bound=I18NResourceItem)


class I18NResourceContainer(Generic[T]):
    _EMPTY: "I18NResourceContainer | None" = None

    def __init__(self, last_updated_at: GeneralDateTime | None = None) -> None:
        self.items: dict[str, T] = {}
        self.lastUpdatedAt = last_updated_at or GeneralDateTime.now()

    @classmethod
    def empty(cls) -> "I18NResourceContainer":
        if cls._EMPTY is None:
            cls._EMPTY = I18NResourceContainer()
        return cls._EMPTY

    def addAll(self, items: list[T]) -> None:  # noqa: N802
        for item in items:
            self.add(item)


    def add(self, item: T) -> None:
        self.items[item.identifier()] = item

    def contains(self, identifier: str) -> bool:
        return identifier in self.items

    def getContent(self, identifier: str) -> str:  # noqa: N802
        return self.items[identifier].content()


    def getContentOptional(self, identifier: str) -> str | None:  # noqa: N802
        item = self.items.get(identifier)
        return item.content() if item is not None else None


    def createContentsMap(self) -> dict[str, str]:  # noqa: N802
        return {k: v.content() for k, v in self.items.items()}


    def createContentsMapByClassId(self, class_id: str) -> dict[str, str]:  # noqa: N802
        result: dict[str, str] = {}
        for item in self.items.values():
            if isinstance(item, ProgramResourceItem) and item.programId == class_id:
                result[item.identifier()] = item.content()
        return result


    def createContentsMapByResourceType(self, resource_type: I18NResourceType) -> dict[str, str]:  # noqa: N802
        return {
            item.identifier(): item.content()
            for item in self.items.values()
            if item.resourceType() == resource_type
        }


    def getLastUpdatedAt(self) -> GeneralDateTime:  # noqa: N802
        return self.lastUpdatedAt

