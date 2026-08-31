"""nts.arc.task.internal.DefaultAsyncTaskInfoService."""
from __future__ import annotations

from typing import Any

from nts.arc.task.async_task import AsyncTask
from nts.arc.task.async_task_info import AsyncTaskInfo, AsyncTaskStatus, getRegistry
from nts.arc.task.data.task_data_observer import TaskDataObserver


class DefaultAsyncTaskInfoService:
    DELETES_DEAD_TASKS = True
    HOURS_LIFESPAN_OF_ENDED_TASK = 24

    def __init__(self, registry: Any = None) -> None:
        self.repository = registry or getRegistry()

    def setupTaskDataObserverInto(self, task_id: str, data_setter: Any) -> None:
        # Observer calls insertTaskData/updateTaskData on this service
        observer = TaskDataObserver(self)
        observer.setTaskId(task_id)
        data_setter.addObserver(observer)

    def createNewInfoOf(self, task_or_id: AsyncTask | str) -> AsyncTaskInfo:
        if isinstance(task_or_id, AsyncTask):
            info = AsyncTaskInfo.newTask(task_or_id.getId())
        else:
            info = AsyncTaskInfo.newTask(task_or_id)
        self.repository.put(info)
        return info

    def update(self, task_info: AsyncTaskInfo) -> None:
        self.repository.put(task_info)

    def find(self, task_id: str) -> AsyncTaskInfo | None:
        return self.repository.find(task_id)

    def requestToCancel(self, task_id: str) -> None:
        self.repository.requestToCancel(task_id)

    def hasBeenRequestedToCancel(self, task_id: str) -> bool:
        info = self.repository.find(task_id)
        if info is None:
            return False
        return info.status in {AsyncTaskStatus.REQUESTED_CANCEL, AsyncTaskStatus.CANCELLED}

    def insertTaskData(self, task_id: str, data: Any) -> None:
        info = self.repository.find(task_id)
        if info is None:
            return
        key = getattr(data, "key", None)
        value = getattr(data, "value", str(data))
        info.task_datas.append({"key": key, "value": value})

    def updateTaskData(self, task_id: str, data: Any) -> None:
        info = self.repository.find(task_id)
        if info is None:
            return
        key = getattr(data, "key", None)
        value = getattr(data, "value", str(data))
        for row in info.task_datas:
            if row.get("key") == key:
                row["value"] = value
                return
        info.task_datas.append({"key": key, "value": value})
