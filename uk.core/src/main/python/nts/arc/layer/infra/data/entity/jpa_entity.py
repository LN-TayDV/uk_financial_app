"""nts.arc.layer.infra.data.entity.JpaEntity — base entity identity helpers."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Any, Optional


class JpaEntity(ABC):
    """Abstract JPA entity base: table name + key equality (Java port)."""

    @staticmethod
    def getTableName(entityClass: type) -> str:
        table = getattr(entityClass, "__tablename__", None) or getattr(
            entityClass, "TABLE_NAME", None
        )
        if table:
            return str(table)
        meta = getattr(entityClass, "_meta", None)
        if meta is not None and getattr(meta, "db_table", None):
            return str(meta.db_table)
        return entityClass.__name__

    @abstractmethod
    def getKey(self) -> Any:
        ...

    def hashCode(self) -> int:
        key = self.getKey()
        return 0 if key is None else hash(key)

    def __hash__(self) -> int:
        return self.hashCode()

    def equals(self, obj: object) -> bool:
        if obj is None:
            return False
        key = self.getKey()
        if isinstance(obj, JpaEntity):
            return key == obj.getKey()
        return key == obj

    def __eq__(self, other: object) -> bool:
        if other is None:
            return False
        # Match Java: obj.equals(this.getKey())
        key = self.getKey()
        try:
            return other == key  # type: ignore[operator]
        except Exception:
            return False

    def toString(self) -> str:
        return f"{type(self).__name__}(key={self.getKey()!r})"

    def __repr__(self) -> str:
        return self.toString()
