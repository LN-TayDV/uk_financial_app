"""nts.arc.task.concurrent.BoundedVirtualExecutor — ThreadPoolExecutor + semaphore bound."""
from __future__ import annotations

from concurrent.futures import Future, ThreadPoolExecutor
from threading import Semaphore
from typing import Callable, Collection, TypeVar

from nts.arc.system.arc_runtime_settings import ArcRuntimeSettings

T = TypeVar("T")


class BoundedVirtualExecutor:
    """
    Java uses virtual threads; Python uses ThreadPoolExecutor with a concurrency semaphore
    (same permit semantics as BoundedVirtualExecutor).
    """

    def __init__(self, max_concurrency: int) -> None:
        self._maxConcurrency = max(1, max_concurrency)
        self._delegate = ThreadPoolExecutor(
            max_workers=self._maxConcurrency, thread_name_prefix="arc-bounded"
        )
        self._permits = Semaphore(self._maxConcurrency)

    @classmethod
    def createDefault(cls) -> "BoundedVirtualExecutor":
        return cls(ArcRuntimeSettings.getAsyncCorePoolSize())

    @classmethod
    def create(cls, max_concurrency: int) -> "BoundedVirtualExecutor":
        return cls(max_concurrency)

    def maxConcurrency(self) -> int:
        return self._maxConcurrency

    def submit(self, task: Callable[[], None]) -> Future[None]:
        return self._delegate.submit(self._runWithPermit, task)

    def supply(self, task: Callable[[], T]) -> Future[T]:
        def _run() -> T:
            self._permits.acquire()
            try:
                return task()
            finally:
                self._permits.release()

        return self._delegate.submit(_run)

    def invokeAll(self, tasks: Collection[Callable[[], None]]) -> None:
        futures = [self.submit(t) for t in tasks]
        for f in futures:
            f.result()

    def _runWithPermit(self, task: Callable[[], None]) -> None:
        self._permits.acquire()
        try:
            task()
        finally:
            self._permits.release()

    def close(self) -> None:
        self._delegate.shutdown(wait=True)

    def __enter__(self) -> "BoundedVirtualExecutor":
        return self

    def __exit__(self, *args: object) -> None:
        self.close()
