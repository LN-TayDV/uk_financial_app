"""nts.arc.layer.dom.domainevent.DomainEventSubscriber — Java path parity."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Generic, TypeVar

from nts.arc.layer.dom.domainevent.domain_event import DomainEvent
from nts.arc.task.tran import AtomTask

E = TypeVar("E", bound=DomainEvent)


class DomainEventSubscriber(ABC, Generic[E]):
    @abstractmethod
    def subscribedToEventType(self) -> type[E]: ...

    @abstractmethod
    def handle(self, domain_event: E) -> AtomTask: ...

    def handleEvent(self, domain_event: DomainEvent) -> AtomTask:
        return self.handle(domain_event)  # type: ignore[arg-type]
