"""nts.arc.task.tran.TransactionService."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Callable, Collection, Iterable, TypeVar

T = TypeVar("T")


class TransactionService(ABC):
    @abstractmethod
    def execute(self, task: Callable[[], None]) -> None: ...

    @abstractmethod
    def allInOneTransaction(self, tasks: Iterable[Callable[[], None]]) -> None: ...

    @abstractmethod
    def separateForEachTask(self, tasks: Iterable[Callable[[], None]]) -> None: ...

    @abstractmethod
    def parallel(self, source: Collection[T], task: Callable[[T], object]) -> None: ...

    @abstractmethod
    def requiresNew(self, runnable: Callable[[], None]) -> None: ...
