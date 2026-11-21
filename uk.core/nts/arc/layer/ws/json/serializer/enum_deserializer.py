"""nts.arc.layer.ws.json.serializer.EnumDeserializer."""
from __future__ import annotations

from typing import Any, Type


class EnumDeserializer:
    @staticmethod
    def deserialize(enum_cls: Type, data: Any):
        if data is None:
            return None
        if isinstance(data, enum_cls):
            return data
        if isinstance(data, dict):
            name = data.get("name")
            if name is not None and hasattr(enum_cls, name):
                return getattr(enum_cls, name)
            value = data.get("value")
            for m in enum_cls:
                if getattr(m, "value", None) == value:
                    return m
        if isinstance(data, str) and hasattr(enum_cls, data):
            return getattr(enum_cls, data)
        raise ValueError(f"Cannot deserialize {data!r} as {enum_cls}")
