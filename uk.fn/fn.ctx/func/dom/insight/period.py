"""Period aggregate — BCTC theo kỳ (pure domain)."""
from __future__ import annotations

from dataclasses import dataclass, field
from enum import Enum

from nts.arc.layer.dom import AggregateRoot, DomainEvent, InvariantViolation


class CertStatus(str, Enum):
    DRAFT = "DRAFT"
    CERTIFIED = "CERTIFIED"
    REOPENED = "REOPENED"


class StatementCodes:
    DUPONT = ("DT", "LNST", "TS", "VCSH")
    Z = ("WC", "LN_GIU_LAI", "EBIT", "VCSH", "NO", "TS")


@dataclass
class PeriodFacts(AggregateRoot[str]):
    period_id: str
    statements: dict[str, float] = field(default_factory=dict)
    cert_status: CertStatus = CertStatus.DRAFT
    certified_by: str | None = None
    certified_at: str | None = None

    def __post_init__(self) -> None:
        AggregateRoot.__init__(self)
        self.id = self.period_id

    @property
    def certified(self) -> bool:
        return self.cert_status == CertStatus.CERTIFIED

    def get(self, code: str) -> float | None:
        return self.statements.get(code)

    def hasDupontPack(self) -> bool:
        return all(k in self.statements for k in StatementCodes.DUPONT)

    def hasZPack(self) -> bool:
        return all(k in self.statements for k in StatementCodes.Z)

    def certify(self, actor: str, at: str) -> None:
        if not self.hasDupontPack():
            raise InvariantViolation(
                "Thiếu pack Dupont (DT/LNST/TS/VCSH)",
                code="MISSING_DUPONT_PACK",
            )
        if self.cert_status == CertStatus.CERTIFIED:
            raise InvariantViolation("Kỳ đã chốt", code="ALREADY_CERTIFIED")
        self.cert_status = CertStatus.CERTIFIED
        self.certified_by = actor
        self.certified_at = at
        self.raiseEvent(
            DomainEvent(
                name="PeriodCertified",
                payload={"periodId": self.period_id, "actor": actor},
            )
        )

    def reopen(self) -> None:
        self.cert_status = CertStatus.REOPENED
        self.certified_by = None
        self.certified_at = None
        self.raiseEvent(
            DomainEvent(name="PeriodReopened", payload={"periodId": self.period_id})
        )
