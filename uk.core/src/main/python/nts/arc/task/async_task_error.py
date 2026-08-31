"""nts.arc.task.AsyncTaskError."""
from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional

from nts.arc.error.business_exception import BundledBusinessException, BusinessException
from nts.arc.error.optimistic_lock_exception import OptimisticLockException
from nts.arc.error.throwable_analyzer import ThrowableAnalyzer
from nts.arc.task.async_task_error_type import AsyncTaskErrorType


def _now() -> datetime:
    return datetime.now(timezone.utc)


class AsyncTaskError:
    def __init__(
        self,
        errorType: AsyncTaskErrorType | BaseException | None = None,
        message: str | None = None,
        messageId: str | None = None,
    ) -> None:
        if isinstance(errorType, BaseException):
            self._initFromThrowable(errorType)
            return
        self.atTime = _now()
        self._errorType = errorType if errorType is not None else AsyncTaskErrorType.OTHER_EXCEPTION
        self.message = message or ""
        self.messageId = messageId
        self.stack_trace: str | None = None

    def _initFromThrowable(self, error: BaseException) -> None:
        self.atTime = _now()
        self.stack_trace = None
        be = BusinessException.takeFrom(error)
        bbe = (
            BundledBusinessException.takeFrom(error)
            if hasattr(BundledBusinessException, "takeFrom")
            else (error if isinstance(error, BundledBusinessException) else None)
        )
        ole = (
            OptimisticLockException.takeFrom(error)
            if hasattr(OptimisticLockException, "takeFrom")
            else (error if isinstance(error, OptimisticLockException) else None)
        )

        if be is not None and not isinstance(be, BundledBusinessException):
            self._errorType = AsyncTaskErrorType.BUSINESS_EXCEPTION
            self.message = be.getMessage()
            self.messageId = be.getMessageId()
        elif bbe is not None:
            self._errorType = AsyncTaskErrorType.BUSINESS_EXCEPTION
            self.message = bbe.getMessage()
            ids = bbe.getMessageId()
            self.messageId = "\n".join(ids) if isinstance(ids, list) else (str(ids) if ids else None)
        elif ole is not None:
            self._errorType = AsyncTaskErrorType.OPTIMISTIC_LOCK_EXCEPTION
            self.message = ole.getMessage() if hasattr(ole, "getMessage") else str(ole)
            self.messageId = ole.getMessageId() if hasattr(ole, "getMessageId") else None
        else:
            self._errorType = AsyncTaskErrorType.OTHER_EXCEPTION
            root = ThrowableAnalyzer(error).root()
            self.message = (root.getMessage() if hasattr(root, "getMessage") else str(root)) if root else str(error)
            self.messageId = None

    @classmethod
    def fromException(cls, exc: BaseException) -> AsyncTaskError:
        return cls(exc)

    def isBusinessException(self) -> bool:
        return self._errorType == AsyncTaskErrorType.BUSINESS_EXCEPTION

    def isOptimisticLockException(self) -> bool:
        return self._errorType == AsyncTaskErrorType.OPTIMISTIC_LOCK_EXCEPTION

    @property
    def errorType(self) -> str:
        return self._errorType.name
