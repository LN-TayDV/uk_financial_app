"""nts.arc.collection.StreamWrapper — thin iterable wrapper (Java Stream shell)."""
from __future__ import annotations

from collections.abc import Callable, Iterable, Iterator
from typing import Generic, TypeVar

T = TypeVar("T")
R = TypeVar("R")


class StreamWrapper(Generic[T]):
    def __init__(self, source: Iterable[T]) -> None:
        self._source = list(source)

    def __iter__(self) -> Iterator[T]:
        return iter(self._source)

    def filter(self, predicate: Callable[[T], bool]) -> "StreamWrapper[T]":
        return StreamWrapper(x for x in self._source if predicate(x))

    def map(self, mapper: Callable[[T], R]) -> "StreamWrapper[R]":
        return StreamWrapper(mapper(x) for x in self._source)

    def count(self) -> int:
        return len(self._source)

    def toList(self) -> list[T]:
        return list(self._source)

    def forEach(self, action: Callable[[T], None]) -> None:
        for item in self._source:
            action(item)

    def anyMatch(self, predicate: Callable[[T], bool]) -> bool:
        return any(predicate(x) for x in self._source)

    def allMatch(self, predicate: Callable[[T], bool]) -> bool:
        return all(predicate(x) for x in self._source)

    def findFirst(self) -> T | None:
        return self._source[0] if self._source else None

