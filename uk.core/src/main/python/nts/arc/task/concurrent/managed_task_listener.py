"""nts.arc.task.concurrent.ManagedTaskListener."""
from __future__ import annotations

from abc import ABC, abstractmethod
from concurrent.futures import Future
from typing import Any, Optional


class ManagedTaskListener(ABC):
    @abstractmethod
    def taskSubmitted(self, future: Future[Any], executor: Any, task: Any) -> None:
        ...

    @abstractmethod
    def taskStarting(self, future: Future[Any], executor: Any, task: Any) -> None:
        ...

    @abstractmethod
    def taskDone(
        self, future: Future[Any], executor: Any, task: Any, error: Optional[BaseException]
    ) -> None:
        ...

    @abstractmethod
    def taskAborted(
        self, future: Future[Any], executor: Any, task: Any, error: Optional[BaseException]
    ) -> None:
        ...
