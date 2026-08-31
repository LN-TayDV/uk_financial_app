"""PRIMARY ports: nts.arc.time / primitive / domainevent."""
from __future__ import annotations

from nts.arc.layer.dom.domainevent import (
    DefaultDomainEventPublisher,
    DomainEvent,
    DomainEventPublisherHolder,
    DomainEventSubscriber,
)
from nts.arc.primitive import StringPrimitiveValue
from nts.arc.task.tran import AtomTask
from nts.arc.time import GeneralDate, YearMonth


def test_general_date_plus_days():
    d = GeneralDate.ymd(2024, 1, 31)
    assert d.plusDays(1).toDate().isoformat() == "2024-02-01"
    assert d.addDays(1).format("ISO") == "2024-02-01"
    assert d.plusMonths(1).format("ISO") == "2024-02-29"
    assert GeneralDate.parse("2024-06-15").compare(GeneralDate.ymd(2024, 6, 15)) == 0


def test_year_month():
    ym = YearMonth.of(2024, 1)
    assert ym.v() == 202401
    assert ym.plusMonths(1).format() == "2024-02"
    assert ym.lastGeneralDate().format("ISO") == "2024-01-31"
    assert YearMonth.parse("2024-03").month() == 3


def test_string_primitive_value():
    pv = StringPrimitiveValue("hello")
    assert pv.v() == "hello"
    assert StringPrimitiveValue(None).v() == ""
    assert pv == StringPrimitiveValue("hello")


def test_domain_event_publish_subscribe():
    seen: list[str] = []

    class SampleSubscriber(DomainEventSubscriber[DomainEvent]):
        def subscribedToEventType(self) -> type[DomainEvent]:
            return DomainEvent

        def handle(self, domain_event: DomainEvent) -> AtomTask:
            return AtomTask.of(lambda: seen.append(domain_event.name or "ok"))

    publisher = DefaultDomainEventPublisher([SampleSubscriber()])
    DomainEventPublisherHolder.set(publisher)

    event = DomainEvent(name="ping")
    task = event.publish()
    task.run()
    assert seen == ["ping"]
