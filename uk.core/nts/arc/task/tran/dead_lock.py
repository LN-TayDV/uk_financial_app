"""nts.arc.task.tran.DeadLock — SQL deadlock detection + retry helper."""
from __future__ import annotations

import logging
import time
from abc import ABC, abstractmethod
from typing import Callable

log = logging.getLogger(__name__)

SQL_DEADLOCK_STATE = "40001"
ORACLE_DEADLOCK_STATE = "61000"


class DeadLock:
    @staticmethod
    def rerunOnDeadLock(option: "DeadLock.ControlOption", task: Callable[[], None]) -> None:
        DeadLock._internalRetryOnDeadLock(option, 0, task)

    @staticmethod
    def _internalRetryOnDeadLock(
        option: "DeadLock.ControlOption", current_count_rerun: int, task: Callable[[], None]
    ) -> None:
        try:
            task()
        except Exception as ex:
            if not DeadLock.isSQLDeadLock(ex):
                raise
            new_count = current_count_rerun + 1
            DeadLock.defaultRerunProcess(option, new_count)
            DeadLock._internalRetryOnDeadLock(option, new_count, task)

    @staticmethod
    def defaultRerunProcess(option: "DeadLock.ControlOption", current_count_rerun: int) -> None:
        log.warning("Deadlock transaction retry: attempt %s", current_count_rerun)
        if not option.canRerunWithCount(current_count_rerun):
            DeadLock.throwExceptionOverMaxRerun(option)
        DeadLock.waitToRerun(option, current_count_rerun)

    @staticmethod
    def throwExceptionOverMaxRerun(option: "DeadLock.ControlOption") -> None:
        raise RuntimeError(
            f"Deadlock transaction retry count exceeded max {option.maxRerunByDeadlock()}"
        )

    @staticmethod
    def waitToRerun(option: "DeadLock.ControlOption", current_count_rerun: int) -> None:
        try:
            time.sleep((current_count_rerun * option.millisToWaitByReruns()) / 1000.0)
        except InterruptedError:
            pass

    @staticmethod
    def isSQLDeadLock(ex: BaseException) -> bool:
        cur: BaseException | None = ex
        while cur is not None:
            sql_state = getattr(cur, "sqlstate", None) or getattr(cur, "pgcode", None)
            if sql_state in (SQL_DEADLOCK_STATE, ORACLE_DEADLOCK_STATE):
                return True
            msg = str(cur).lower()
            if "deadlock" in msg:
                return True
            cur = cur.__cause__ or cur.__context__
        return False

    class ControlOption(ABC):
        MAX_RERUN_BY_DEADLOCK = 100
        MILLIS_TO_WAIT_BY_RERUNS = 50

        @staticmethod
        def createDefault() -> "DeadLock.ControlOption":
            class _Default(DeadLock.ControlOption):
                def millisToWaitByReruns(self) -> int:
                    return DeadLock.ControlOption.MILLIS_TO_WAIT_BY_RERUNS

                def maxRerunByDeadlock(self) -> int:
                    return DeadLock.ControlOption.MAX_RERUN_BY_DEADLOCK

            return _Default()

        @abstractmethod
        def maxRerunByDeadlock(self) -> int: ...

        @abstractmethod
        def millisToWaitByReruns(self) -> int: ...

        def canRerunWithCount(self, current_count_rerun: int) -> bool:
            return current_count_rerun < self.maxRerunByDeadlock()
