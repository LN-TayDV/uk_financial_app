"""nts.arc.task.data.TaskDataChangedEvent."""
from __future__ import annotations

from nts.arc.task.data.async_task_data import AsyncTaskData
from nts.arc.task.data.event_type import EventType


class TaskDataChangedEvent:
    def __init__(self, type_: EventType, data: AsyncTaskData) -> None:
        self.type = type_
        self.data = data

    def getType(self) -> EventType:
        return self.type

    def getData(self) -> AsyncTaskData:
        return self.data
