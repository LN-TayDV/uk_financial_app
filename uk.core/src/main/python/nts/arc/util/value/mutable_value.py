"""nts.arc.util.value.MutableValue."""
from __future__ import annotations

from typing import Callable, Generic, Optional, TypeVar

T = TypeVar("T")


class MutableValue(Generic[T]):
    def __init__(self, obj: Optional[T] = None) -> None:
        self._obj: Optional[T] = obj

    @staticmethod
    def of(defaultValue: Optional[T] = None) -> "MutableValue[T]":
        return MutableValue(defaultValue)

    def set(self, obj) -> None:
        if callable(obj):
            self._obj = obj(self._obj)
        else:
            self._obj = obj

    def get(self) -> T:
        if self._obj is None:
            raise ValueError("MutableValue is empty")
        return self._obj

    def optional(self) -> Optional[T]:
        return self._obj
