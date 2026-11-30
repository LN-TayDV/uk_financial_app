from __future__ import annotations
from dataclasses import dataclass
from typing import Any

@dataclass(frozen=True)
class UidDTO:
    id: str
    name: str
    value: str | None = None
    def to_dict(self) -> dict[str, Any]:
        return {"id": self.id, "name": self.name, "value": self.value}
