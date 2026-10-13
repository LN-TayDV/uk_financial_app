"""nts.arc.task.webapi.AsyncTaskInfoWebService — thin service helpers for async WS."""
from __future__ import annotations

from typing import Any, Callable

from nts.arc.task.async_task_info import AsyncTaskInfo, getRegistry


class AsyncTaskInfoWebService:
    """Parity with Java AsyncTaskInfoWebService (general-info + requesttocancel)."""

    def __init__(self, registry=None) -> None:
        self.registry = registry or getRegistry()

    def get(self, task_id: str) -> dict[str, Any] | None:
        info = self.registry.find(task_id)
        return None if info is None else info.toDict()

    def requestToCancel(self, task_id: str) -> dict[str, Any] | None:
        info = self.registry.requestToCancel(task_id)
        return None if info is None else info.toDict()

    def enqueueSync(self, fn: Callable[..., Any], *args: Any, **kwargs: Any) -> dict[str, Any]:
        """Dev fallback: run callable in-process and track status (like uk_core.task)."""
        info = AsyncTaskInfo.newTask()
        self.registry.put(info)
        info.started()
        try:
            if info.status.name == "REQUESTED_CANCEL":
                info.cancelled()
            else:
                result = fn(*args, **kwargs)
                info.finished(result)
        except Exception as exc:  # noqa: BLE001 — surface on task record
            info.abortedDueTo(exc)
        return info.toDict()
