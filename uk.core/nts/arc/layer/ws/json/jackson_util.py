"""nts.arc.layer.ws.json.JacksonUtil."""
from __future__ import annotations

import json
from typing import Any


class JacksonUtil:
    @staticmethod
    def toJson(obj: Any) -> str:
        return json.dumps(obj, default=str, ensure_ascii=False)

    @staticmethod
    def fromJson(text: str) -> Any:
        return json.loads(text)
