"""nts.arc.task.tran.AtomTask — Java path parity (subset)."""
from __future__ import annotations

from collections.abc import Callable, Iterable
from typing import Self


class AtomTask:
    def __init__(self, task: Callable[[], None]) -> None:
        self._task = task

    @classmethod
    def of(cls, task: Callable[[], None]) -> Self:
        return cls(task)

    @classmethod
    def none(cls) -> Self:
        return cls(lambda: None)

    @classmethod
    def bundle(cls, tasks: Iterable[AtomTask]) -> Self:
        task_list = list(tasks)

        def _run() -> None:
            for t in task_list:
                t.run()

        return cls(_run)

    def then(self, then_task: Callable[[], None]) -> AtomTask:
        previous = self._task

        def _run() -> None:
            previous()
            then_task()

        return AtomTask(_run)

    def run(self) -> None:
        self._task()

    def __call__(self) -> None:
        self.run()
