"""nts.arc.task.AsyncTaskErrorType."""
from __future__ import annotations

from enum import IntEnum


class AsyncTaskErrorType(IntEnum):
    OTHER_EXCEPTION = 0
    BUSINESS_EXCEPTION = 1
    OPTIMISTIC_LOCK_EXCEPTION = 2

    @staticmethod
    def of(value: int) -> AsyncTaskErrorType:
        return AsyncTaskErrorType(value)
