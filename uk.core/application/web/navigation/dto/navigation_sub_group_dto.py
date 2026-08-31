"""application.web.navigation.dto.NavigationSubGroupDto."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True, slots=True)
class NavigationSubGroupDto:
    id: str
    groupId: str
    title: str

    def toDict(self) -> dict[str, Any]:
        return {"id": self.id, "groupId": self.groupId, "title": self.title}
