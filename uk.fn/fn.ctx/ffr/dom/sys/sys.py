"""ffr.dom.sys — Domain entities for System Configuration (SYS-101..106)."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


@dataclass(frozen=True)
class SysConfigDTO:
    code: str
    name: str
    value: str | int | float | bool | None = None
    description: str | None = None
    updated_at: str | None = None

    def to_dict(self) -> dict[str, Any]:
        return {
            "code": self.code,
            "name": self.name,
            "value": self.value,
            "description": self.description,
            "updatedAt": self.updated_at,
        }
