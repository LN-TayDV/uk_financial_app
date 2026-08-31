"""nts.arc.layer.ws.json.serializer.EnumObject."""
from __future__ import annotations

from typing import Any


class EnumObject:
    def __init__(self, value: Any = None, name: str | None = None) -> None:
        self.value = value
        self.name = name
