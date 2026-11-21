"""nts.arc.layer.infra.data.query.EntitySelect."""
from __future__ import annotations

from typing import Generic, TypeVar

T = TypeVar("T")


class EntitySelect(Generic[T]):
    def __init__(self, entity_class: type[T], alias: str = "e") -> None:
        self.entity_class = entity_class
        self.alias = alias
        self._where: list[str] = []

    def where(self, clause: str) -> "EntitySelect[T]":
        self._where.append(clause)
        return self

    def toJpql(self) -> str:  # noqa: N802
        base = f"SELECT {self.alias} FROM {self.entity_class.__name__} {self.alias}"
        if self._where:
            return base + " WHERE " + " AND ".join(self._where)
        return base

