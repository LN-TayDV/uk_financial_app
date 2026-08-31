"""nts.arc.task.parallel.internal.ParallelConcurrency."""
from __future__ import annotations

from threading import Semaphore
from typing import Callable, TypeVar

from nts.arc.system.arc_runtime_settings import ArcRuntimeSettings

T = TypeVar("T")

_NESTED_DEPTH = 0
_DEPTH_LOCK = __import__("threading").Lock()


class ParallelConcurrency:
    def __init__(self) -> None:
        raise TypeError("ParallelConcurrency is a static utility")

    @staticmethod
    def currentLimit() -> int:
        cores = ArcRuntimeSettings.getAsyncCorePoolSize()
        with _DEPTH_LOCK:
            depth = max(1, _NESTED_DEPTH)
        return max(1, cores // depth)

    @staticmethod
    def semaphoreForCurrentLimit() -> Semaphore:
        return Semaphore(ParallelConcurrency.currentLimit())

    @staticmethod
    def runNested(action: Callable[[], T]) -> T:
        global _NESTED_DEPTH
        with _DEPTH_LOCK:
            _NESTED_DEPTH += 1
        try:
            return action()
        finally:
            with _DEPTH_LOCK:
                _NESTED_DEPTH -= 1
