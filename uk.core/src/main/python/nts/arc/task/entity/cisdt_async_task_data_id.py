"""nts.arc.task.entity.CisdtAsyncTaskDataId — embeddable PK."""
from __future__ import annotations


class CisdtAsyncTaskDataId:
    def __init__(self, taskId: str = "", dataKey: str = "") -> None:
        self.taskId = taskId
        self.dataKey = dataKey

    def getTaskId(self) -> str:
        return self.taskId

    def getDataKey(self) -> str:
        return self.dataKey

    def __eq__(self, other: object) -> bool:
        return (
            isinstance(other, CisdtAsyncTaskDataId)
            and self.taskId == other.taskId
            and self.dataKey == other.dataKey
        )

    def __hash__(self) -> int:
        return hash((self.taskId, self.dataKey))
