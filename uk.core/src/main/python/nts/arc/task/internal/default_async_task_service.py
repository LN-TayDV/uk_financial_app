"""nts.arc.task.internal.DefaultAsyncTaskService — registry-backed executor."""
from __future__ import annotations

from typing import Any

from nts.arc.task.async_task import AsyncTask
from nts.arc.task.async_task_info import AsyncTaskInfo, AsyncTaskStatus, getRegistry
from nts.arc.task.internal.default_async_task_info_service import DefaultAsyncTaskInfoService


class DefaultAsyncTaskService:
    def __init__(self, info_service: DefaultAsyncTaskInfoService | None = None) -> None:
        self.infoService = info_service or DefaultAsyncTaskInfoService()
        self.registry = getRegistry()

    def execute(self, task: AsyncTask) -> str:
        if task.isKeepsTrack():
            info = self.infoService.createNewInfoOf(task)
            if task.getDataSetter() is not None:
                self.infoService.setupTaskDataObserverInto(task.getId(), task.getDataSetter())
            try:
                info.started()
                task.run()
                info.finished()
            except BaseException as ex:
                info.abortedDueTo(ex)
            finally:
                self.infoService.update(info)
        else:
            task.run()
        return task.getId()

    def requestToCancel(self, task_id: str) -> None:
        self.infoService.requestToCancel(task_id)

    def hasBeenRequestedToCancel(self, task_id: str) -> bool:
        return self.infoService.hasBeenRequestedToCancel(task_id)
