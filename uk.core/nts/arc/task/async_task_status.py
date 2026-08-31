"""nts.arc.task.AsyncTaskStatus."""
from __future__ import annotations

from enum import Enum


class AsyncTaskStatus(str, Enum):
    PENDING = "PENDING"
    RUNNING = "RUNNING"
    COMPLETED = "COMPLETED"
    ABORTED = "ABORTED"
    REQUESTED_CANCEL = "REQUESTED_CANCEL"
    CANCELLED = "CANCELLED"

    @property
    def intValue(self) -> int:
        return {
            AsyncTaskStatus.PENDING: 1,
            AsyncTaskStatus.RUNNING: 2,
            AsyncTaskStatus.COMPLETED: 3,
            AsyncTaskStatus.ABORTED: 4,
            AsyncTaskStatus.REQUESTED_CANCEL: 5,
            AsyncTaskStatus.CANCELLED: 6,
        }[self]

    @staticmethod
    def of(value: int) -> AsyncTaskStatus:
        mapping = {
            1: AsyncTaskStatus.PENDING,
            2: AsyncTaskStatus.RUNNING,
            3: AsyncTaskStatus.COMPLETED,
            4: AsyncTaskStatus.ABORTED,
            5: AsyncTaskStatus.REQUESTED_CANCEL,
            6: AsyncTaskStatus.CANCELLED,
        }
        if value not in mapping:
            # fall through EnumAdaptor for consistency with other int enums
            raise ValueError(f"not found: {value} of AsyncTaskStatus")
        return mapping[value]

    def hasBeenEnded(self) -> bool:
        return self in {
            AsyncTaskStatus.COMPLETED,
            AsyncTaskStatus.ABORTED,
            AsyncTaskStatus.CANCELLED,
        }

    def hasBeenRequestedToCancelled(self) -> bool:
        return self in {AsyncTaskStatus.REQUESTED_CANCEL, AsyncTaskStatus.CANCELLED}

