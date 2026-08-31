"""nts.arc.layer.infra.data.JpaRepository — in-memory base with find/persist/remove."""
from __future__ import annotations

from typing import Any, Optional, TypeVar

from nts.arc.layer.infra.data.command.command_proxy import CommandProxy
from nts.arc.layer.infra.data.default_entity_manager_loader import DefaultEntityManagerLoader
from nts.arc.layer.infra.data.entity.jpa_entity import JpaEntity
from nts.arc.layer.infra.data.entity_manager_loader import EntityManagerLoader
from nts.arc.layer.infra.data.query.query_proxy import QueryProxy

T = TypeVar("T")


class InMemoryEntityManager:
    """Minimal EM stand-in shared by CommandProxy / QueryProxy / JpaRepository."""

    def __init__(self) -> None:
        self.store: dict[type, dict[Any, Any]] = {}

    def persist(self, entity: Any) -> None:
        key = entity.getKey() if isinstance(entity, JpaEntity) else getattr(entity, "id", id(entity))
        self.store.setdefault(type(entity), {})[key] = entity

    def find(self, entity_class: type[T], primary_key: Any) -> Optional[T]:
        return self.store.get(entity_class, {}).get(primary_key)  # type: ignore[return-value]

    def remove(self, entity: Any) -> None:
        key = entity.getKey() if isinstance(entity, JpaEntity) else getattr(entity, "id", id(entity))
        self.store.get(type(entity), {}).pop(key, None)


class JpaRepository:
    """Abstract-style repository with in-memory defaults for Python parity tests."""

    def __init__(
        self,
        entity_manager_loader: EntityManagerLoader | None = None,
        jpa_helper: Any = None,
        entity_manager: InMemoryEntityManager | None = None,
    ) -> None:
        self._em = entity_manager or InMemoryEntityManager()
        self.entityManagerLoader = entity_manager_loader or DefaultEntityManagerLoader(self._em)
        self.jpaHelper = jpa_helper

    def getEntityManager(self) -> Any:
        return self.entityManagerLoader.getEntityManager()

    def queryProxy(self) -> QueryProxy:
        return QueryProxy(self.getEntityManager(), store=self._em.store)

    def commandProxy(self) -> CommandProxy:
        return CommandProxy(self.getEntityManager(), self.jpaHelper)

    def persist(self, entity: Any) -> None:
        self.commandProxy().persist(entity)

    def find(self, entity_class: type[T], primary_key: Any) -> Optional[T]:
        return self.queryProxy().find(primary_key, entity_class)

    def remove(self, entity: Any) -> None:
        self.commandProxy().remove(entity)
