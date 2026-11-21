"""nts.arc.util.value.DiscreteValue — discrete comparable value sequence (Java port)."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Generic, List, TypeVar

T = TypeVar("T", bound="DiscreteValue")


class DiscreteValue(ABC, Generic[T]):
    """Values that can step forward/backward and form closed ranges."""

    @staticmethod
    def list(from_: "DiscreteValue", to: "DiscreteValue") -> List:
        results: List = []
        cur = from_
        while cur.compareTo(to) <= 0:
            results.append(cur)
            cur = cur.increase()
        return results

    @abstractmethod
    def nextValue(self, isIncrement: bool):
        ...

    def increase(self):
        return self.nextValue(True)

    def decrease(self):
        return self.nextValue(False)

    @abstractmethod
    def compareTo(self, other) -> int:
        ...

    def __lt__(self, other: object) -> bool:
        if not isinstance(other, DiscreteValue):
            return NotImplemented
        return self.compareTo(other) < 0

    def __le__(self, other: object) -> bool:
        if not isinstance(other, DiscreteValue):
            return NotImplemented
        return self.compareTo(other) <= 0
