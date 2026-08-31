"""nts.arc.collection.CollectionUtil — partition / split helpers."""
from __future__ import annotations

from collections.abc import Callable, Collection, Iterable, Mapping, Sequence, Set
from typing import TypeVar

T = TypeVar("T")
K = TypeVar("K")
V = TypeVar("V")


class CollectionUtil:
    @staticmethod
    def isEmpty(lst: Collection | None) -> bool:
        return lst is None or len(lst) == 0

    @staticmethod
    def partitionBySize(lst: Sequence[T] | Collection[T], size: int) -> list[list[T]]:
        if size <= 0:
            raise ValueError("size must be positive")
        items = list(lst)
        return [items[i : i + size] for i in range(0, len(items), size)]

    @staticmethod
    def partition(lst: Sequence[T] | Collection[T], size: int) -> list[list[T]]:
        """Java CollectionUtil.partition — same as partitionBySize."""
        return CollectionUtil.partitionBySize(lst, size)

    @staticmethod
    def split(
        source: Sequence[T] | Set[T] | Mapping[K, V],
        unit_size: int,
        consumer: Callable,
    ) -> None:
        if isinstance(source, Mapping):
            entries = list(source.items())
            for i in range(0, len(entries), unit_size):
                chunk = dict(entries[i : i + unit_size])
                if not chunk:
                    return
                consumer(chunk)
            return

        if isinstance(source, Set) and not isinstance(source, (list, tuple)):
            items = list(source)
            for i in range(0, len(items), unit_size):
                chunk = set(items[i : i + unit_size])
                if not chunk:
                    return
                consumer(chunk)
            return

        items = list(source)
        for i in range(0, len(items), unit_size):
            chunk = items[i : i + unit_size]
            if not chunk:
                return
            consumer(chunk)
