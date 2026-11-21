"""Customer — canonical AR counterparty domain entity (T-025).

Scope decision (mirrors T-020's Invoice-not-Payable split): this entity covers KH (khách hàng /
customers) only — the receivable-side counterparty. Suppliers (NCC) remain out of scope, matching
the same AR-first sequencing this codebase has followed since T-020 (no real Payable/AP entity
exists, so a "Supplier" entity would have nothing real to attach to yet).

Field shape intentionally mirrors the existing apar/101/a settings screen's `Apar101Partner` type
(doiTac/hanMucTinDung/soNgayChoNo/chietKhauThanhToanSom/canhBaoDatPhanTram) so that screen's existing
form UI can be reused almost unchanged when it flips from its mock PARTNERS array to this real store
for KH rows — see docs/research/system_audit/T024_GLOBAL_DATA_CONNECTIVITY_AUDIT.md §6. Only
creditLimit and alertThresholdPercent are actually consumed by another screen today (apar/001/a's
credit-limit-near-threshold check); paymentTermDays/earlyPaymentDiscountPercent are carried for form
parity but have no real consumer yet — kept because they're already part of the settings UI's
existing invariants, not invented fresh here.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone
from decimal import Decimal, InvalidOperation
from typing import Any

VN_TZ = timezone(timedelta(hours=7))


class CustomerValidationError(ValueError):
    """Raised when constructing/updating a Customer violates a domain invariant."""


def _parseDecimal(raw: Any, field_name: str) -> Decimal:
    try:
        value = Decimal(str(raw))
    except (InvalidOperation, TypeError) as ex:
        raise CustomerValidationError(f"{field_name} must be a valid number: {raw}") from ex
    return value


@dataclass(frozen=True, slots=True)
class Customer:
    """
    Domain invariants (least-destructive set, matching apar/101/a's own existing form validation —
    not inventing new business policy):
      - id, name non-empty; name unique across the store (case-sensitive exact match, same as
        apar101.a.vm.ts's own duplicate check)
      - creditLimit > 0 (a zero/negative credit limit is not a real limit)
      - alertThresholdPercent in [1, 100] (matches apar101.a.vm.ts's own SPEC §8 range)
      - paymentTermDays >= 0
      - earlyPaymentDiscountPercent in [0, 100]
    """

    id: str
    name: str
    creditLimit: Decimal
    paymentTermDays: int = 30
    earlyPaymentDiscountPercent: Decimal = Decimal("0")
    alertThresholdPercent: Decimal = Decimal("80")
    updatedAt: str = field(default_factory=lambda: datetime.now(VN_TZ).isoformat())

    def __post_init__(self) -> None:
        if not self.id or not self.id.strip():
            raise CustomerValidationError("id is required")
        if not self.name or not self.name.strip():
            raise CustomerValidationError("name is required")
        if not isinstance(self.creditLimit, Decimal) or self.creditLimit <= 0:
            raise CustomerValidationError(f"creditLimit must be a positive Decimal: {self.creditLimit!r}")
        if self.paymentTermDays < 0:
            raise CustomerValidationError(f"paymentTermDays must be >= 0: {self.paymentTermDays}")
        if not (0 <= self.earlyPaymentDiscountPercent <= 100):
            raise CustomerValidationError(
                f"earlyPaymentDiscountPercent must be in [0, 100]: {self.earlyPaymentDiscountPercent}"
            )
        if not (1 <= self.alertThresholdPercent <= 100):
            raise CustomerValidationError(f"alertThresholdPercent must be in [1, 100]: {self.alertThresholdPercent}")

    @staticmethod
    def create(
        id: str,
        name: str,
        creditLimit: Any,
        paymentTermDays: Any = 30,
        earlyPaymentDiscountPercent: Any = 0,
        alertThresholdPercent: Any = 80,
    ) -> "Customer":
        try:
            payment_term_days = int(paymentTermDays)
        except (TypeError, ValueError) as ex:
            raise CustomerValidationError(f"paymentTermDays must be an integer: {paymentTermDays}") from ex
        return Customer(
            id=id,
            name=name,
            creditLimit=_parseDecimal(creditLimit, "creditLimit"),
            paymentTermDays=payment_term_days,
            earlyPaymentDiscountPercent=_parseDecimal(earlyPaymentDiscountPercent, "earlyPaymentDiscountPercent"),
            alertThresholdPercent=_parseDecimal(alertThresholdPercent, "alertThresholdPercent"),
            updatedAt=datetime.now(VN_TZ).isoformat(),
        )

    def withUpdates(self, **changes: Any) -> "Customer":
        merged = {
            "id": self.id,
            "name": changes.get("name", self.name),
            "creditLimit": changes.get("creditLimit", self.creditLimit),
            "paymentTermDays": changes.get("paymentTermDays", self.paymentTermDays),
            "earlyPaymentDiscountPercent": changes.get(
                "earlyPaymentDiscountPercent", self.earlyPaymentDiscountPercent
            ),
            "alertThresholdPercent": changes.get("alertThresholdPercent", self.alertThresholdPercent),
        }
        return Customer.create(**merged)

    def toDict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "name": self.name,
            "creditLimit": float(self.creditLimit),
            "paymentTermDays": self.paymentTermDays,
            "earlyPaymentDiscountPercent": float(self.earlyPaymentDiscountPercent),
            "alertThresholdPercent": float(self.alertThresholdPercent),
            "updatedAt": self.updatedAt,
        }

    @staticmethod
    def fromDict(row: dict[str, Any]) -> "Customer":
        return Customer(
            id=row["id"],
            name=row["name"],
            creditLimit=Decimal(str(row["creditLimit"])),
            paymentTermDays=int(row.get("paymentTermDays", 30)),
            earlyPaymentDiscountPercent=Decimal(str(row.get("earlyPaymentDiscountPercent", 0))),
            alertThresholdPercent=Decimal(str(row.get("alertThresholdPercent", 80))),
            updatedAt=row.get("updatedAt", datetime.now(VN_TZ).isoformat()),
        )
