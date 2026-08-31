"""nts.arc.layer.dom — DDD building blocks (Java AggregateRoot / DomainObject parity)."""

from nts.arc.layer.dom.aggregate_root import AggregateRoot, Entity, ValueObject
from nts.arc.layer.dom.domain_object import DomainObject
from nts.arc.layer.dom.domainevent import (
    DefaultDomainEventPublisher,
    DomainEvent,
    DomainEventPublisher,
    DomainEventPublisherHolder,
    DomainEventSubscriber,
)
from nts.arc.layer.dom.errors import DomainError, InvariantViolation

__all__ = [
    "AggregateRoot",
    "DefaultDomainEventPublisher",
    "DomainEvent",
    "DomainEventPublisher",
    "DomainEventPublisherHolder",
    "DomainEventSubscriber",
    "DomainObject",
    "DomainError",
    "Entity",
    "InvariantViolation",
    "ValueObject",
]
