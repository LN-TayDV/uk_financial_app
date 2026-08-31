"""nts.arc.validate — require helpers (lightweight port of validation entry points)."""
from __future__ import annotations

from typing import Any, TypeVar

from nts.arc.error import BusinessException
from nts.arc.layer.dom.errors import InvariantViolation

T = TypeVar("T")


def require(condition: bool, message: str, *, code: str = "VALIDATION") -> None:
    if not condition:
        raise InvariantViolation(message, code=code)


def requireBusiness(condition: bool, message_id: str, *parameters: str) -> None:
    if not condition:
        raise BusinessException(message_id=message_id, parameters=list(parameters))


def requireNonEmpty(value: Any, field: str) -> str:
    if value is None or (isinstance(value, str) and not value.strip()):
        raise InvariantViolation(f"{field} is required", code="REQUIRED")
    return str(value).strip()


def requirePresent(value: T | None, field: str) -> T:
    if value is None:
        raise InvariantViolation(f"{field} must be present", code="REQUIRED")
    return value
