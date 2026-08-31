"""nts.arc.layer.dom.domainevent.DomainEvent — Java path parity."""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Any
from uuid import uuid4

from nts.arc.task.tran import AtomTask


@dataclass
class DomainEvent:
    """Base domain event. Subclass or use directly with ``name`` / ``payload``."""

    event_id: str = field(default_factory=lambda: str(uuid4()))
    occurred_at: datetime = field(default_factory=lambda: datetime.now(timezone.utc))
    name: str = ""
    payload: dict[str, Any] = field(default_factory=dict)

    def publish(self) -> AtomTask:
        from nts.arc.layer.dom.domainevent.domain_event_publisher_holder import (
            DomainEventPublisherHolder,
        )

        return DomainEventPublisherHolder.publish(self)
