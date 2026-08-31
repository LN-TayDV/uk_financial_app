"""nts.arc.task.parallel.internal.ParallelWithManagedThread."""
from __future__ import annotations

from concurrent.futures import Executor, Future, wait
from threading import Semaphore
from typing import Callable, Collection, Optional, TypeVar

from nts.arc.task.parallel.internal.parallel_concurrency import ParallelConcurrency

S = TypeVar("S")


class ParallelWithManagedThread:
    def __init__(self) -> None:
        raise TypeError("ParallelWithManagedThread is a static utility")

    @staticmethod
    def forEach(
        executor: Executor, sources: Collection[S], action: Callable[[S], None]
    ) -> None:
        if not sources:
            return

        def _body() -> None:
            permits = ParallelConcurrency.semaphoreForCurrentLimit()
            failure: list[Optional[BaseException]] = [None]
            futures: list[Future[None]] = []
            for source in sources:
                futures.append(
                    executor.submit(
                        ParallelWithManagedThread._runOne, source, action, permits, failure
                    )
                )
            wait(futures)
            for f in futures:
                # surface executor-level errors (e.g. shutdown)
                try:
                    f.result()
                except BaseException:
                    pass
            ex = failure[0]
            if ex is not None:
                raise ex

        ParallelConcurrency.runNested(_body)

    @staticmethod
    def _runOne(
        source: S,
        action: Callable[[S], None],
        permits: Semaphore,
        failure: list[Optional[BaseException]],
    ) -> None:
        if failure[0] is not None:
            return
        permits.acquire()
        try:
            if failure[0] is None:
                action(source)
        except BaseException as ex:
            ParallelWithManagedThread._recordFailure(failure, ex)
        finally:
            permits.release()

    @staticmethod
    def _recordFailure(failure: list[Optional[BaseException]], ex: BaseException) -> None:
        if failure[0] is None:
            failure[0] = ex if isinstance(ex, Exception) else RuntimeError(str(ex))
