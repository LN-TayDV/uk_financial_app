"""nts.arc.task.data."""
from __future__ import annotations

from nts.arc.task.data.async_task_data import AsyncTaskData
from nts.arc.task.data.event_type import EventType
from nts.arc.task.data.task_data_changed_event import TaskDataChangedEvent
from nts.arc.task.data.task_data_observer import TaskDataObserver
from nts.arc.task.data.task_data_setter import TaskDataSetter

__all__ = [
    "AsyncTaskData",
    "EventType",
    "TaskDataChangedEvent",
    "TaskDataObserver",
    "TaskDataSetter",
]
