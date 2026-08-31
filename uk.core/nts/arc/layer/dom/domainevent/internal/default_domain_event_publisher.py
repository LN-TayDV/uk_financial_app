"""nts.arc.layer.dom.domainevent.internal.DefaultDomainEventPublisher — Java path parity."""
from __future__ import annotations

from collections import defaultdict

from nts.arc.layer.dom.domainevent.domain_event import DomainEvent
from nts.arc.layer.dom.domainevent.domain_event_subscriber import DomainEventSubscriber
from nts.arc.task.tran import AtomTask


class DefaultDomainEventPublisher:
    def __init__(self, subscribers: list[DomainEventSubscriber] | None = None) -> None:
        self._subscribers = list(subscribers or [])
        self._subscribers_map: dict[type, list[DomainEventSubscriber]] = defaultdict(list)
        self.initialize()

    def initialize(self) -> None:
        self._subscribers_map = defaultdict(list)
        for subscriber in self._subscribers:
            self._subscribers_map[subscriber.subscribedToEventType()].append(subscriber)

    def register(self, subscriber: DomainEventSubscriber) -> None:
        self._subscribers.append(subscriber)
        self._subscribers_map[subscriber.subscribedToEventType()].append(subscriber)

    def publish(self, domain_event: DomainEvent) -> AtomTask:
        matched = self._subscribers_map.get(type(domain_event))
        if not matched:
            return AtomTask.none()
        return AtomTask.bundle([s.handleEvent(domain_event) for s in matched])
