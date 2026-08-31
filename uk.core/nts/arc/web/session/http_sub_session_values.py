"""nts.arc.web.session.HttpSubSessionValues."""
from __future__ import annotations

from typing import Any


class HttpSubSessionValues:
    def __init__(self) -> None:
        self._values: dict[str, Any] = {}

    @staticmethod
    def empty() -> HttpSubSessionValues:
        return HttpSubSessionValues()

    def get(self, key: str) -> Any:
        return self._values.get(key)

    def put(self, key: str, value: Any) -> None:
        self._values[key] = value
