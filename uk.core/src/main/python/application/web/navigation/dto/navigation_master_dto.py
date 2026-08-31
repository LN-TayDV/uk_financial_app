"""application.web.navigation.dto.NavigationMasterDto."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True, slots=True)
class NavigationMasterDto:
    id: str
    title: str

    def toDict(self) -> dict[str, Any]:
        return {"id": self.id, "title": self.title}
