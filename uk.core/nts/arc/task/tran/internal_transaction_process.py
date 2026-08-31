"""nts.arc.task.tran.InternalTransactionProcess — in-process transaction shell."""
from __future__ import annotations

from typing import Callable


class InternalTransactionProcess:
    """
    Java uses Spring @Transactional(REQUIRES_NEW / REQUIRED).
    Python: run callables in-process; real DB transaction boundaries belong to the ORM layer.
    """

    def requiresNew(self, runnable: Callable[[], None]) -> None:
        runnable()

    def required(self, task: Callable[[], None]) -> None:
        task()
