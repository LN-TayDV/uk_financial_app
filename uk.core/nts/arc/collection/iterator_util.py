"""nts.arc.collection.IteratorUtil — iterable map/filter/flatten helpers."""
from __future__ import annotations

from collections.abc import Callable, Iterable, Iterator
from typing import Generic, Optional, TypeVar

S = TypeVar("S")
R = TypeVar("R")
T = TypeVar("T")


class IteratorUtil:
    @staticmethod
    def toList(iterable: Iterable[T]) -> list[T]:
        return list(iterable)

    @staticmethod
    def iterable(sources: Iterable[S], process: Callable[[S], R]) -> Iterable[R]:
        return _ProcessIterable(sources, process)

    @staticmethod
    def iterableFilter(
        sources: Iterable[S], process_filter: Callable[[S], Optional[R]]
    ) -> Iterable[R]:
        return _FilterIterable(sources, process_filter)

    @staticmethod
    def iterableFlatten(
        sources: Iterable[S], process: Callable[[S], Iterable[R]]
    ) -> Iterable[R]:
        nested = IteratorUtil.iterable(sources, process)
        return IteratorUtil.flatten(nested)

    @staticmethod
    def flatten(nested_iterable: Iterable[Iterable[T]]) -> Iterable[T]:
        return _FlattenIterable(nested_iterable)

    @staticmethod
    def merge(a: Iterable[T], b: Iterable[T]) -> Iterable[T]:
        return IteratorUtil.flatten([a, b])

    @staticmethod
    def filter(sources: Iterable[T], predicate: Callable[[T], bool]) -> Iterable[T]:
        return IteratorUtil.iterableFilter(
            sources, lambda current: current if predicate(current) else None
        )


class ProcessIterator(Generic[S, R]):
    def __init__(self, iterator: Iterator[S], process: Callable[[S], R]) -> None:
        self._iterator = iterator
        self._process = process

    def __iter__(self) -> "ProcessIterator[S, R]":
        return self

    def __next__(self) -> R:
        return self._process(next(self._iterator))


class FilterIterator(Generic[S, R]):
    def __init__(
        self, iterator: Iterator[S], process: Callable[[S], Optional[R]]
    ) -> None:
        self._iterator = iterator
        self._process = process
        self._current: Optional[R] = None
        self._has = False

    def __iter__(self) -> "FilterIterator[S, R]":
        return self

    def __next__(self) -> R:
        while not self._has:
            source = next(self._iterator)
            result = self._process(source)
            if result is not None:
                self._current = result
                self._has = True
        self._has = False
        return self._current  # type: ignore[return-value]


class FlattenIterator(Generic[T]):
    def __init__(self, nested_iterable: Iterable[Iterable[T]]) -> None:
        self._outer = iter(nested_iterable)
        self._inner: Iterator[T] | None = None

    def __iter__(self) -> "FlattenIterator[T]":
        return self

    def __next__(self) -> T:
        while True:
            if self._inner is None:
                self._inner = iter(next(self._outer))
            try:
                return next(self._inner)
            except StopIteration:
                self._inner = None


class _ProcessIterable(Generic[S, R]):
    def __init__(self, sources: Iterable[S], process: Callable[[S], R]) -> None:
        self._sources = sources
        self._process = process

    def __iter__(self) -> ProcessIterator[S, R]:
        return ProcessIterator(iter(self._sources), self._process)


class _FilterIterable(Generic[S, R]):
    def __init__(
        self, sources: Iterable[S], process: Callable[[S], Optional[R]]
    ) -> None:
        self._sources = sources
        self._process = process

    def __iter__(self) -> FilterIterator[S, R]:
        return FilterIterator(iter(self._sources), self._process)


class _FlattenIterable(Generic[T]):
    def __init__(self, nested: Iterable[Iterable[T]]) -> None:
        self._nested = nested

    def __iter__(self) -> FlattenIterator[T]:
        return FlattenIterator(self._nested)


# Java nested class names
IteratorUtil.ProcessIterator = ProcessIterator  # type: ignore[attr-defined]
IteratorUtil.FilterIterator = FilterIterator  # type: ignore[attr-defined]
IteratorUtil.FlattenIterator = FlattenIterator  # type: ignore[attr-defined]
