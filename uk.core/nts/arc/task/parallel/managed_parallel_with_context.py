"""nts.arc.task.parallel.ManagedParallelWithContext."""
from __future__ import annotations

import random
import time
from abc import ABC, abstractmethod
from typing import Callable, Collection, TypeVar

from nts.arc.task.tran.dead_lock import DeadLock

T = TypeVar("T")


class ControlOption(DeadLock.ControlOption):
    @staticmethod
    def createDefault() -> "ControlOption":
        deadlock_option = DeadLock.ControlOption.createDefault()

        class _Default(ControlOption):
            def millisToWaitByReruns(self) -> int:
                return deadlock_option.millisToWaitByReruns()

            def maxRerunByDeadlock(self) -> int:
                return deadlock_option.maxRerunByDeadlock()

            def millisRandomDelay(self) -> int:
                return 0

        return _Default()

    @staticmethod
    def custom() -> "ControlOption.Custom":
        return ControlOption.Custom()

    @staticmethod
    def fromCustom(custom: "ControlOption.Custom") -> "ControlOption":
        class _FromCustom(ControlOption):
            def maxRerunByDeadlock(self) -> int:
                return custom._maxRerunByDeadlock

            def millisToWaitByReruns(self) -> int:
                return custom._millisToWaitByReruns

            def millisRandomDelay(self) -> int:
                return custom._millisRandomDelay

        return _FromCustom()

    def millisRandomDelay(self) -> int:
        return 0

    def delayRandom(self) -> None:
        max_delay = self.millisRandomDelay()
        if max_delay > 0:
            wait_millis = random.randrange(max_delay)
            time.sleep(wait_millis / 1000.0)

    class Custom:
        def __init__(self) -> None:
            default = ControlOption.createDefault()
            self._millisToWaitByReruns = default.millisToWaitByReruns()
            self._maxRerunByDeadlock = default.maxRerunByDeadlock()
            self._millisRandomDelay = default.millisRandomDelay()

        # Java fields exposed for ControlOption.fromCustom
        @property
        def millisToWaitByReruns(self) -> int:  # type: ignore[override]
            return self._millisToWaitByReruns

        @property
        def maxRerunByDeadlock(self) -> int:  # type: ignore[override]
            return self._maxRerunByDeadlock

        @property
        def millisRandomDelay(self) -> int:  # type: ignore[override]
            return self._millisRandomDelay

        # Java fluent setters (method names match Java; use set* to avoid property clash)
        def setMillisToWaitByReruns(self, value: int) -> "ControlOption.Custom":
            self._millisToWaitByReruns = value
            return self

        def setMaxRerunByDeadlock(self, value: int) -> "ControlOption.Custom":
            self._maxRerunByDeadlock = value
            return self

        def setMillisRandomDelay(self, value: int) -> "ControlOption.Custom":
            self._millisRandomDelay = value
            return self


class ManagedParallelWithContext(ABC):
    def forEach(self, *args, **kwargs) -> None:  # noqa: N802 — Java name
        """
        Overloads (Java):
          forEach(Collection, Consumer)
          forEach(ControlOption.Custom, Collection, Consumer)
          forEach(ControlOption, Collection, Consumer)
        """
        if len(args) == 2:
            source, action = args
            return self._forEachImpl(ControlOption.createDefault(), source, action)
        if len(args) == 3:
            control, source, action = args
            if isinstance(control, ControlOption.Custom):
                return self._forEachImpl(ControlOption.fromCustom(control), source, action)
            return self._forEachImpl(control, source, action)
        raise TypeError("forEach expects (sources, action) or (controlOption, sources, action)")

    @abstractmethod
    def _forEachImpl(
        self,
        controlOption: ControlOption,
        source: Collection[T],
        action: Callable[[T], None],
    ) -> None:
        ...


ManagedParallelWithContext.ControlOption = ControlOption  # type: ignore[attr-defined]
