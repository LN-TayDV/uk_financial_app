"""nts.arc.util.Nullable."""
from __future__ import annotations

from typing import Callable, Generic, Optional, TypeVar, overload

V = TypeVar("V")
R = TypeVar("R")


class Nullable(Generic[V]):
    def __init__(self, value: Optional[V]) -> None:
        self.nullableValue = value

    @staticmethod
    def of(nullableValue: Optional[V]) -> "Nullable[V]":
        return Nullable(nullableValue)

    def isNull(self) -> bool:
        return self.nullableValue is None

    def isPresent(self) -> bool:
        return self.nullableValue is not None

    def map(self, mapper: Callable[[V], R]) -> "Nullable[R]":
        if self.isNull():
            return Nullable.of(None)  # type: ignore[arg-type]
        return Nullable.of(mapper(self.nullableValue))  # type: ignore[arg-type]

    def get(self, mapper: Callable[[V], R] | None = None):
        if mapper is None:
            return self.nullableValue
        return self.map(mapper).get()

    @staticmethod
    def getMapped(nullableValue, mapper):
        return Nullable.of(nullableValue).get(mapper)
