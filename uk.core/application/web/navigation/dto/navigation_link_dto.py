"""application.web.navigation.dto.NavigationLinkDto."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True, slots=True)
class NavigationLinkDto:
    id: str
    label: str
    path: str

    def toDict(self) -> dict[str, Any]:
        return {"id": self.id, "label": self.label, "path": self.path}
