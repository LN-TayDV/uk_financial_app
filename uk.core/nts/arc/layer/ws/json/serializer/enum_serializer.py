"""nts.arc.layer.ws.json.serializer.EnumSerializer."""
from __future__ import annotations

from typing import Any


class EnumSerializer:
    @staticmethod
    def serialize(value: Any) -> Any:
        if value is None:
            return None
        if hasattr(value, "value") and hasattr(value, "name"):
            return {"value": value.value, "name": value.name}
        if hasattr(value, "name"):
            return {"name": value.name}
        return str(value)
