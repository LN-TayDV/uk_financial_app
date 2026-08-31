"""nts.arc.task.concurrent.BoundedVirtualExecutorService."""
from __future__ import annotations

from concurrent.futures import Executor, Future
from typing import Any, Callable

from nts.arc.task.concurrent.bounded_virtual_executor import BoundedVirtualExecutor


class BoundedVirtualExecutorService(Executor):
    def __init__(self, delegate: BoundedVirtualExecutor) -> None:
        self._delegate = delegate
        self._shutdown = False

    @classmethod
    def createDefault(cls) -> "BoundedVirtualExecutorService":
        return cls(BoundedVirtualExecutor.createDefault())

    @classmethod
    def create(cls, max_concurrency: int) -> "BoundedVirtualExecutorService":
        return cls(BoundedVirtualExecutor.create(max_concurrency))

    def submit(self, fn: Callable[..., Any], /, *args: Any, **kwargs: Any) -> Future[Any]:  # type: ignore[override]
        if self._shutdown:
            raise RuntimeError("Executor shut down")
        if args or kwargs:
            return self._delegate.supply(lambda: fn(*args, **kwargs))
        return self._delegate.submit(fn)  # type: ignore[arg-type]

    def execute(self, command: Callable[[], None]) -> None:
        if self._shutdown:
            raise RuntimeError("Executor shut down")
        self._delegate.submit(command)

    def shutdown(self, wait: bool = True, *, cancel_futures: bool = False) -> None:
        self._shutdown = True
        self._delegate.close()

    def shutdownNow(self) -> list:
        self.shutdown()
        return []

    def isShutdown(self) -> bool:
        return self._shutdown

    def isTerminated(self) -> bool:
        return self._shutdown

    def awaitTermination(self, timeout: float | None = None) -> bool:
        return self._shutdown

    def close(self) -> None:
        self.shutdown()

    def __enter__(self) -> "BoundedVirtualExecutorService":
        return self

    def __exit__(self, *args: object) -> None:
        self.close()
