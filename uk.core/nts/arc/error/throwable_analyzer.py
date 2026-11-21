"""nts.arc.error.ThrowableAnalyzer — peel cause chain / find by type."""
from __future__ import annotations

import traceback
from typing import TypeVar

T = TypeVar("T", bound=BaseException)


class ThrowableAnalyzer:
    def __init__(self, throwable: BaseException | None) -> None:
        self.head = throwable
        self.hierarchy: list[BaseException] = []
        if throwable is not None:
            self._peel(throwable, self.hierarchy)

    @staticmethod
    def _peel(throwable: BaseException, hierarchy: list[BaseException]) -> None:
        hierarchy.append(throwable)
        cause = throwable.__cause__ or throwable.__context__
        if cause is None or cause is throwable:
            return
        # Avoid cycles
        if cause in hierarchy:
            return
        ThrowableAnalyzer._peel(cause, hierarchy)

    def findByClass(self, *target_classes: type[T]) -> T | None:  # noqa: N802
        for t in self.hierarchy:
            if isinstance(t, target_classes):
                return t  # type: ignore[return-value]
        return None


    def root(self) -> BaseException | None:
        if not self.hierarchy:
            return None
        return self.hierarchy[-1]

    def getStackTrace(self) -> str:  # noqa: N802
        if self.head is None:
            return ""
        return "".join(traceback.format_exception(type(self.head), self.head, self.head.__traceback__))

