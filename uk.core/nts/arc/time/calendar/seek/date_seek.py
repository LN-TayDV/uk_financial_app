"""nts.arc.time.calendar.seek.DateSeek."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Generic, TypeVar

T = TypeVar("T")


class DateSeek(ABC, Generic[T]):
    @abstractmethod
    def next(self, base: T):
        ...

    @abstractmethod
    def previous(self, base: T):
        ...
