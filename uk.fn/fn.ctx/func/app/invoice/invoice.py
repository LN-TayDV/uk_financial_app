"""Invoice — canonical AR transaction domain entity (T-020).

Not an APAR001A-specific DTO. Represents a genuine business transaction (a bill issued to a
customer) intended as the future authoritative source for AR Aging, Receivables, Cash Forecast,
Liquidity, and Covenant analysis — none of which are wired to it yet (that is T-021/T-022/T-023,
explicitly out of scope here).

Money representation: `Decimal` at the boundary (construction/validation/arithmetic), matching
the precedent set by `func.app.formula`'s scenario DTOs (`Decimal(str(x))` conversion) and by
`ffr.dom.cashflow.CashFlowAmount`'s own range-checked Decimal value object. Storage on disk is a
plain JSON number (float) because every JSON-file store in this repo already is — JSON has no
native Decimal type, so this is not a downgrade from any existing real persistence path, only from
the ffr scaffold's own (non-durable, non-JSON) in-memory representation.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime, timedelta, timezone
from decimal import Decimal, InvalidOperation
from typing import Any, Literal

VN_TZ = timezone(timedelta(hours=7))

InvoiceStatus = Literal["OPEN", "PAID", "VOID"]
_VALID_STATUSES: tuple[InvoiceStatus, ...] = ("OPEN", "PAID", "VOID")


class InvoiceValidationError(ValueError):
    """Raised when constructing/updating an Invoice violates a domain invariant."""


def _parseDate(raw: Any, field_name: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise InvoiceValidationError(f"{field_name} is required (ISO date string, e.g. 2026-06-01)")
    try:
        date.fromisoformat(raw)
    except ValueError as ex:
        raise InvoiceValidationError(f"{field_name} must be a valid ISO date (YYYY-MM-DD): {raw}") from ex
    return raw


def _parseAmount(raw: Any) -> Decimal:
    try:
        value = Decimal(str(raw))
    except (InvalidOperation, TypeError) as ex:
        raise InvoiceValidationError(f"amount must be a valid number: {raw}") from ex
    if value <= 0:
        raise InvoiceValidationError(f"amount must be positive: {value}")
    return value


def _parseStatus(raw: Any) -> InvoiceStatus:
    if raw not in _VALID_STATUSES:
        raise InvoiceValidationError(f"status must be one of {_VALID_STATUSES}: {raw!r}")
    return raw  # type: ignore[return-value]


@dataclass(frozen=True, slots=True)
class Invoice:
    """
    Domain invariants enforced at construction (§7 — deliberately minimal, not invented accounting
    policy where the real business rule is unknown):
      - id, customerName non-empty
      - amount > 0 (a zero/negative invoice is not a real bill)
      - issueDate, dueDate must be valid ISO dates
      - dueDate must not be strictly before issueDate (the one uncontroversial date invariant;
        specific payment-terms policy, e.g. "net 30", is NOT enforced here — that is a business
        decision this task has no authority to invent, left for a future settings-driven rule)
    """

    id: str
    customerName: str
    issueDate: str
    dueDate: str
    amount: Decimal
    currency: str = "VND"
    status: InvoiceStatus = "OPEN"
    updatedAt: str = field(default_factory=lambda: datetime.now(VN_TZ).isoformat())

    def __post_init__(self) -> None:
        if not self.id or not self.id.strip():
            raise InvoiceValidationError("id is required")
        if not self.customerName or not self.customerName.strip():
            raise InvoiceValidationError("customerName is required")
        _parseDate(self.issueDate, "issueDate")
        _parseDate(self.dueDate, "dueDate")
        if date.fromisoformat(self.dueDate) < date.fromisoformat(self.issueDate):
            raise InvoiceValidationError(
                f"dueDate ({self.dueDate}) cannot be before issueDate ({self.issueDate})"
            )
        if not isinstance(self.amount, Decimal) or self.amount <= 0:
            raise InvoiceValidationError(f"amount must be a positive Decimal: {self.amount!r}")
        if not self.currency or not self.currency.strip():
            raise InvoiceValidationError("currency is required")
        _parseStatus(self.status)

    @staticmethod
    def create(
        id: str,
        customerName: str,
        issueDate: str,
        dueDate: str,
        amount: Any,
        currency: str = "VND",
        status: Any = "OPEN",
    ) -> "Invoice":
        """Factory that normalizes loosely-typed input (e.g. from a JSON request body) before
        handing off to the frozen dataclass's own __post_init__ invariants."""
        return Invoice(
            id=id,
            customerName=customerName,
            issueDate=_parseDate(issueDate, "issueDate"),
            dueDate=_parseDate(dueDate, "dueDate"),
            amount=_parseAmount(amount),
            currency=currency or "VND",
            status=_parseStatus(status or "OPEN"),
            updatedAt=datetime.now(VN_TZ).isoformat(),
        )

    def withUpdates(self, **changes: Any) -> "Invoice":
        """Returns a new, re-validated Invoice with the given fields patched — the frozen
        dataclass itself is never mutated in place, matching SbizStore's copy-out-never-alias
        convention."""
        merged = {
            "id": self.id,
            "customerName": changes.get("customerName", self.customerName),
            "issueDate": changes.get("issueDate", self.issueDate),
            "dueDate": changes.get("dueDate", self.dueDate),
            "amount": changes.get("amount", self.amount),
            "currency": changes.get("currency", self.currency),
            "status": changes.get("status", self.status),
        }
        return Invoice.create(**merged)

    def toDict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "customerName": self.customerName,
            "issueDate": self.issueDate,
            "dueDate": self.dueDate,
            "amount": float(self.amount),
            "currency": self.currency,
            "status": self.status,
            "updatedAt": self.updatedAt,
        }

    @staticmethod
    def fromDict(row: dict[str, Any]) -> "Invoice":
        return Invoice(
            id=row["id"],
            customerName=row["customerName"],
            issueDate=row["issueDate"],
            dueDate=row["dueDate"],
            amount=Decimal(str(row["amount"])),
            currency=row.get("currency", "VND"),
            status=row.get("status", "OPEN"),
            updatedAt=row.get("updatedAt", datetime.now(VN_TZ).isoformat()),
        )
