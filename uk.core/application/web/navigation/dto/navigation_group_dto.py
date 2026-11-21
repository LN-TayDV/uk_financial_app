"""application.web.navigation.dto.NavigationGroupDto."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True, slots=True)
class NavigationGroupDto:
    id: str
    masterId: str
    title: str

    def toDict(self) -> dict[str, Any]:
        return {"id": self.id, "masterId": self.masterId, "title": self.title}
