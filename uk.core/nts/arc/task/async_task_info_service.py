"""nts.arc.task.AsyncTaskInfoService."""
from __future__ import annotations

from typing import Any, Protocol, runtime_checkable

from nts.arc.task.async_task import AsyncTask
from nts.arc.task.async_task_info import AsyncTaskInfo


@runtime_checkable
class AsyncTaskInfoService(Protocol):
    def setupTaskDataObserverInto(self, task_id: str, data_setter: Any) -> None: ...

    def createNewInfoOf(self, task_or_id: AsyncTask | str) -> AsyncTaskInfo: ...

    def update(self, task_info: AsyncTaskInfo) -> None: ...

    def find(self, task_id: str) -> AsyncTaskInfo | None: ...

    def requestToCancel(self, task_id: str) -> None: ...

    def hasBeenRequestedToCancel(self, task_id: str) -> bool: ...
