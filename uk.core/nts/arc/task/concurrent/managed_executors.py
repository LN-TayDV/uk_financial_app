"""nts.arc.task.concurrent.ManagedExecutors — ThreadPoolExecutor-friendly wrappers."""
from __future__ import annotations

from concurrent.futures import Executor, Future
from typing import Any, Callable, Mapping, Optional

from nts.arc.task.concurrent.managed_task import ManagedTask
from nts.arc.task.concurrent.managed_task_listener import ManagedTaskListener


class ManagedExecutors:
    def __init__(self) -> None:
        raise TypeError("ManagedExecutors is a static utility")

    @staticmethod
    def managedTask(
        task: Callable[[], None],
        properties: Mapping[str, str] | None,
        listener: ManagedTaskListener,
    ) -> Callable[[], None]:
        wrapped = ManagedExecutors.ManagedTaskWrapper(task, dict(properties or {}))

        def run() -> None:
            ManagedExecutors._executeWithListener(wrapped, listener)

        return run

    @staticmethod
    def submit(
        executor: Executor,
        task: Callable[[], None],
        properties: Mapping[str, str] | None,
        listener: ManagedTaskListener,
    ) -> Future[Any]:
        managed = ManagedExecutors.managedTask(task, properties, listener)
        return executor.submit(managed)

    @staticmethod
    def _executeWithListener(
        task: "ManagedExecutors.ManagedTaskWrapper", listener: ManagedTaskListener
    ) -> None:
        future: Future[Any] = Future()
        listener.taskSubmitted(future, None, task)
        listener.taskStarting(future, None, task)
        error: Optional[BaseException] = None
        try:
            task.run()
            future.set_result(None)
        except BaseException as ex:
            error = ex
            future.set_exception(ex)
            raise
        finally:
            listener.taskDone(future, None, task, error)

    class ManagedTaskWrapper(ManagedTask):
        def __init__(self, task: Callable[[], None], properties: dict[str, str]) -> None:
            self._task = task
            self._properties = properties

        def getExecutionProperties(self) -> Mapping[str, str]:
            return self._properties

        def run(self) -> None:
            self._task()
