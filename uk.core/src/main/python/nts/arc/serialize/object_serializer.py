"""nts.arc.serialize.ObjectSerializer — JSON-based roundtrip (Python stand-in for Java serialization)."""
from __future__ import annotations

import base64
from typing import Any

from nts.arc.serialize.json.json_mapping import JsonMapping


class ObjectSerializer:
    @staticmethod
    def toBytes(obj: Any) -> bytes:
        return JsonMapping.toJson(obj).encode("utf-8")

    @staticmethod
    def restore(data: bytes | str) -> Any:
        if isinstance(data, bytes):
            return JsonMapping.parse(data.decode("utf-8"))
        text = data.strip()
        if text.startswith("{") or text.startswith("["):
            return JsonMapping.parse(text)
        raw = base64.b64decode(text)
        return JsonMapping.parse(raw.decode("utf-8"))

    @staticmethod
    def toBase64(obj: Any) -> str:
        return base64.b64encode(ObjectSerializer.toBytes(obj)).decode("ascii")
