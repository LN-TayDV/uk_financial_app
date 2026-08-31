"""nts.arc.task.AsyncTaskInfo — async task shape + in-memory registry."""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from threading import RLock
from typing import Any
from uuid import uuid4

from nts.arc.task.async_task_error import AsyncTaskError
from nts.arc.task.async_task_status import AsyncTaskStatus

__all__ = [
    "AsyncTaskError",
    "AsyncTaskInfo",
    "AsyncTaskStatus",
    "InMemoryAsyncTaskRegistry",
    "get_registry",
]


def _now() -> datetime:
    return datetime.now(timezone.utc)


@dataclass
class AsyncTaskInfo:
    id: str
    status: AsyncTaskStatus
    created_at: datetime
    started_at: datetime | None = None
    finished_at: datetime | None = None
    error: AsyncTaskError | None = None
    task_datas: list[dict[str, Any]] = field(default_factory=list)
    result: Any = None

    @classmethod
    def newTask(cls, task_id: str | None = None) -> AsyncTaskInfo:
        return cls(id=task_id or str(uuid4()), status=AsyncTaskStatus.PENDING, created_at=_now())

    def started(self) -> None:
        self.status = AsyncTaskStatus.RUNNING
        self.started_at = _now()

    def requestedToCancel(self) -> None:
        self.status = AsyncTaskStatus.REQUESTED_CANCEL

    def cancelled(self) -> None:
        self.status = AsyncTaskStatus.CANCELLED
        self.finished_at = _now()

    def abortedDueTo(self, error: BaseException) -> None:
        self.status = AsyncTaskStatus.ABORTED
        self.finished_at = _now()
        self.error = AsyncTaskError.fromException(error)

    def finished(self, result: Any = None) -> None:
        if self.status == AsyncTaskStatus.RUNNING:
            self.status = AsyncTaskStatus.COMPLETED
            self.finished_at = _now()
            self.result = result

    def isPending(self) -> bool:
        return self.status == AsyncTaskStatus.PENDING

    def isRunning(self) -> bool:
        return self.status in {AsyncTaskStatus.RUNNING, AsyncTaskStatus.REQUESTED_CANCEL}

    def isSucceeded(self) -> bool:
        return self.status == AsyncTaskStatus.COMPLETED

    def isFailed(self) -> bool:
        return self.status == AsyncTaskStatus.ABORTED

    def getId(self) -> str:
        return self.id

    def getStatus(self) -> AsyncTaskStatus:
        return self.status

    def getCreatedAt(self) -> datetime:
        return self.created_at

    def getStartedAt(self) -> datetime | None:
        return self.started_at

    def getFinishedAt(self) -> datetime | None:
        return self.finished_at

    def getError(self) -> AsyncTaskError | None:
        return self.error

    def toDict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "status": self.status.value,
            "createdAt": self.created_at.isoformat(),
            "startedAt": self.started_at.isoformat() if self.started_at else None,
            "finishedAt": self.finished_at.isoformat() if self.finished_at else None,
            "error": None
            if self.error is None
            else {
                "message": self.error.message,
                "errorType": self.error.errorType,
                "stackTrace": self.error.stack_trace,
            },
            "taskDatas": self.task_datas,
            "result": self.result,
        }


class InMemoryAsyncTaskRegistry:
    """Process-local registry — parity stand-in for AsyncTaskInfoRepository."""

    def __init__(self) -> None:
        self._lock = RLock()
        self._tasks: dict[str, AsyncTaskInfo] = {}

    def put(self, info: AsyncTaskInfo) -> AsyncTaskInfo:
        with self._lock:
            self._tasks[info.id] = info
            return info

    def find(self, task_id: str) -> AsyncTaskInfo | None:
        with self._lock:
            return self._tasks.get(task_id)

    def requestToCancel(self, task_id: str) -> AsyncTaskInfo | None:
        with self._lock:
            info = self._tasks.get(task_id)
            if info is None:
                return None
            if info.isRunning() or info.isPending():
                info.requestedToCancel()
            return info

    def clear(self) -> None:
        with self._lock:
            self._tasks.clear()


_REGISTRY = InMemoryAsyncTaskRegistry()


def getRegistry() -> InMemoryAsyncTaskRegistry:
    return _REGISTRY
