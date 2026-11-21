"""nts.arc.layer.dom.domainevent.DomainEventPublisherHolder — Java path parity."""
from __future__ import annotations

from nts.arc.layer.dom.domainevent.domain_event import DomainEvent
from nts.arc.layer.dom.domainevent.domain_event_publisher import DomainEventPublisher
from nts.arc.task.tran import AtomTask


class DomainEventPublisherHolder:
    _publisher: DomainEventPublisher | None = None

    def __init__(self, publisher: DomainEventPublisher) -> None:
        DomainEventPublisherHolder._publisher = publisher

    @classmethod
    def set(cls, publisher: DomainEventPublisher) -> None:
        cls._publisher = publisher

    @classmethod
    def publish(cls, event: DomainEvent) -> AtomTask:
        if cls._publisher is None:
            raise IllegalStateError("DomainEventPublisher is not initialized yet")
        return cls._publisher.publish(event)


class IllegalStateError(RuntimeError):
    pass
