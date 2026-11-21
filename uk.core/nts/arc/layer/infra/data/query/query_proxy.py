"""nts.arc.layer.infra.data.query.QueryProxy — in-memory find."""
from __future__ import annotations

from typing import Any, Optional, TypeVar

T = TypeVar("T")


class QueryProxy:
    def __init__(self, entity_manager: Any = None, store: dict[type, dict[Any, Any]] | None = None) -> None:
        self.entityManager = entity_manager
        if store is not None:
            self._store = store
        elif entity_manager is not None and hasattr(entity_manager, "store"):
            self._store = entity_manager.store
        else:
            self._store = {}

    def find(self, primary_key: Any, entity_class: type[T]) -> Optional[T]:
        if hasattr(primary_key, "v") and callable(primary_key.v):
            primary_key = primary_key.v()
        if self.entityManager is not None and hasattr(self.entityManager, "find"):
            return self.entityManager.find(entity_class, primary_key)
        return self._store.get(entity_class, {}).get(primary_key)  # type: ignore[return-value]

    def select(self, entity_class: type[T]) -> list[T]:
        return list(self._store.get(entity_class, {}).values())  # type: ignore[return-value]
