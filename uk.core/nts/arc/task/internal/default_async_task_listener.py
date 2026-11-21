"""nts.arc.task.internal.DefaultAsyncTaskListener — lifecycle hooks shell."""
from __future__ import annotations

from typing import Any

from nts.arc.task.async_task_info import getRegistry


class DefaultAsyncTaskListener:
    def __init__(self, repository: Any = None) -> None:
        self.repository = repository or getRegistry()

    def taskSubmitted(self, future: Any, executor: Any, task: Any) -> None:
        return None

    def taskStarting(self, future: Any, executor: Any, task: Any) -> None:
        task_id = getattr(task, "id", None) or getattr(task, "getId", lambda: None)()
        if task_id is None:
            return
        info = self.repository.find(task_id)
        if info is not None:
            info.started()
            self.repository.put(info)

    def taskDone(self, future: Any, executor: Any, task: Any, exception: BaseException | None = None) -> None:
        task_id = getattr(task, "id", None) or getattr(task, "getId", lambda: None)()
        if task_id is None:
            return
        info = self.repository.find(task_id)
        if info is None:
            return
        if exception is not None:
            info.abortedDueTo(exception)
        else:
            info.finished()
        self.repository.put(info)
