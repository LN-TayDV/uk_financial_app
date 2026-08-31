"""nts.arc.collection.ListHashMap — multimap keyed lists."""
from __future__ import annotations

from collections.abc import Callable, Sequence
from typing import Generic, TypeVar

K = TypeVar("K")
E = TypeVar("E")


class ListHashMap(dict[K, list[E]], Generic[K, E]):
    @staticmethod
    def create(elements: Sequence[E], key_getter: Callable[[E], K]) -> "ListHashMap[K, E]":
        mapping: ListHashMap[K, E] = ListHashMap()
        for element in elements:
            mapping.addElement(key_getter(element), element)
        return mapping

    def addElement(self, key: K, element: E) -> None:
        if key not in self:
            self[key] = []
        self[key].append(element)

