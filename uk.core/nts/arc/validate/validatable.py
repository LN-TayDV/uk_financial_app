"""nts.arc.validate.Validatable."""
from __future__ import annotations

from typing import Protocol, runtime_checkable


@runtime_checkable
class Validatable(Protocol):
    def validate(self) -> None: ...
