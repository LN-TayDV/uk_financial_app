"""nts.arc.task.AsyncTaskService."""
from __future__ import annotations

from typing import Protocol, runtime_checkable

from nts.arc.task.async_task import AsyncTask


@runtime_checkable
class AsyncTaskService(Protocol):
    def execute(self, task: AsyncTask) -> str: ...

    def requestToCancel(self, task_id: str) -> None: ...

    def hasBeenRequestedToCancel(self, task_id: str) -> bool: ...
