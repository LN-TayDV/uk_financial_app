"""nts.arc.task.data.TaskDataObserver."""
from __future__ import annotations

from typing import Any

from nts.arc.task.data.async_task_data import AsyncTaskData
from nts.arc.task.data.event_type import EventType
from nts.arc.task.data.task_data_changed_event import TaskDataChangedEvent


class TaskDataObserver:
    def __init__(self, repository: Any) -> None:
        self.repository = repository
        self.taskId: str | None = None

    def setTaskId(self, task_id: str) -> None:
        self.taskId = task_id

    def getTaskId(self) -> str | None:
        return self.taskId

    def update(self, _observable: Any, arg: Any) -> None:
        if not isinstance(arg, TaskDataChangedEvent) or self.taskId is None:
            return
        if arg.getType() == EventType.INSERT:
            self._insertData(arg.getData())
        elif arg.getType() == EventType.UPDATE:
            self._updateData(arg.getData())

    def _insertData(self, data: AsyncTaskData) -> None:
        insert = getattr(self.repository, "insertTaskData", None)
        if callable(insert):
            insert(self.taskId, data)

    def _updateData(self, data: AsyncTaskData) -> None:
        update = getattr(self.repository, "updateTaskData", None)
        if callable(update):
            update(self.taskId, data)
