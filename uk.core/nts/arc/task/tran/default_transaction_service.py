"""nts.arc.task.tran.DefaultTransactionService."""
from __future__ import annotations

from typing import Callable, Collection, Iterable, TypeVar

from nts.arc.task.tran.transaction_service import TransactionService

T = TypeVar("T")


class DefaultTransactionService(TransactionService):
    def execute(self, task: Callable[[], None]) -> None:
        task()

    def allInOneTransaction(self, tasks: Iterable[Callable[[], None]]) -> None:
        for t in tasks:
            t()

    def separateForEachTask(self, tasks: Iterable[Callable[[], None]]) -> None:
        for t in tasks:
            t()

    def parallel(self, source: Collection[T], task: Callable[[T], object]) -> None:
        for item in source:
            atom = task(item)
            if hasattr(atom, "run"):
                atom.run()
            elif callable(atom):
                atom()

    def requiresNew(self, runnable: Callable[[], None]) -> None:
        runnable()
