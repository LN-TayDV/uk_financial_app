"""nts.arc.task.data.AsyncTaskData."""
from __future__ import annotations


class AsyncTaskData:
    def __init__(self, key: str, value: str) -> None:
        self.key = key
        self.value = value

    def getKey(self) -> str:
        return self.key

    def getValueAsBoolean(self) -> bool:
        return str(self.value).lower() in {"true", "1", "yes"}

    def getValueAsNumber(self) -> int | None:
        try:
            return int(self.value)
        except (TypeError, ValueError):
            return None

    def getValueAsString(self) -> str:
        return self.value
