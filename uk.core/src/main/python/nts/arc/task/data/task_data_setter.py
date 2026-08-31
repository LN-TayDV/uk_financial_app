"""nts.arc.task.data.TaskDataSetter."""
from __future__ import annotations

from typing import Any, Callable

from nts.arc.task.data.async_task_data import AsyncTaskData
from nts.arc.task.data.event_type import EventType
from nts.arc.task.data.task_data_changed_event import TaskDataChangedEvent


class TaskDataSetter:
    def __init__(self) -> None:
        self._observers: list[Callable[[Any, Any], None]] = []

    def addObserver(self, observer: Any) -> None:
        update = getattr(observer, "update", None)
        if callable(update):
            self._observers.append(update)
        elif callable(observer):
            self._observers.append(observer)

    def _notify(self, event: TaskDataChangedEvent) -> None:
        for obs in list(self._observers):
            obs(self, event)

    def setData(self, key: str, value: Any) -> None:
        data = AsyncTaskData(key, str(value))
        self._notify(TaskDataChangedEvent(EventType.INSERT, data))

    def updateData(self, key: str, value: Any) -> None:
        data = AsyncTaskData(key, str(value))
        self._notify(TaskDataChangedEvent(EventType.UPDATE, data))
