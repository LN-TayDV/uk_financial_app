"""nts.arc.layer.dom.domainevent.DomainEventPublisher — Java path parity."""
from __future__ import annotations

from typing import Protocol

from nts.arc.layer.dom.domainevent.domain_event import DomainEvent
from nts.arc.task.tran import AtomTask


class DomainEventPublisher(Protocol):
    def publish(self, event: DomainEvent) -> AtomTask: ...
