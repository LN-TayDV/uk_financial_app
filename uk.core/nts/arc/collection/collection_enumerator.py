"""nts.arc.collection.CollectionEnumerator — typed collection walk helpers."""
from __future__ import annotations

from collections.abc import Callable, Mapping
from typing import Any, Generic, TypeVar

E = TypeVar("E")


class CollectionEnumerator(Generic[E]):
    def __init__(self, maybe_collection: Any, type_of_element: type[E] | None = None) -> None:
        self.maybeCollection = maybe_collection
        self.typeOfElement = type_of_element

    @staticmethod
    def enumerate(
        maybe_collection: Any, type_of_element: type[E] | None = None
    ) -> "CollectionEnumerator[E]":
        return CollectionEnumerator(maybe_collection, type_of_element)

    def ifSet(self, processor: Callable[[E], None]) -> "CollectionEnumerator[E]":
        coll = self.maybeCollection
        if isinstance(coll, set):
            for element in coll:
                if self.typeOfElement is None or isinstance(element, self.typeOfElement):
                    processor(element)
        return self

    def ifList(self, processor: Callable[[E, int], None]) -> "CollectionEnumerator[E]":
        coll = self.maybeCollection
        if isinstance(coll, list):
            for i, element in enumerate(coll):
                if self.typeOfElement is None or isinstance(element, self.typeOfElement):
                    processor(element, i)
        return self

    def ifMap(self, processor: Callable[[tuple[Any, E]], None]) -> None:
        coll = self.maybeCollection
        if isinstance(coll, Mapping):
            for key, value in coll.items():
                if self.typeOfElement is None or isinstance(value, self.typeOfElement):
                    processor((key, value))

