from __future__ import annotations

from abc import ABC
from dataclasses import dataclass, field
from typing import Any, Generic, TypeVar
from uuid import uuid4

from nts.arc.layer.dom.domain_object import DomainObject
from nts.arc.layer.dom.domainevent import DomainEvent

IdT = TypeVar("IdT")


@dataclass(frozen=True, slots=True)
class ValueObject(ABC):
    pass


class Entity(ABC, Generic[IdT]):
    id: IdT

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Entity):
            return NotImplemented
        return type(self) is type(other) and self.id == other.id

    def __hash__(self) -> int:
        return hash((type(self), self.id))


class AggregateRoot(DomainObject, Entity[IdT], ABC):
    _pending_events: list[DomainEvent]

    def __init__(self, version: int = 0) -> None:
        self.version = version
        self._pending_events = []

    def raiseEvent(self, event: DomainEvent) -> None:
        self._pending_events.append(event)

    def pullEvents(self) -> list[DomainEvent]:
        events = list(self._pending_events)
        self._pending_events.clear()
        return events


def newEventId() -> str:
    return str(uuid4())
