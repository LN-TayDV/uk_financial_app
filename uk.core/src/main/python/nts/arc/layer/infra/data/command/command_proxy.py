"""nts.arc.layer.infra.data.command.CommandProxy — in-memory persist/update/remove."""
from __future__ import annotations

from typing import Any, Collection

from nts.arc.layer.infra.data.entity.contract_tenant_jpa_entity import ContractTenantJpaEntity
from nts.arc.layer.infra.data.entity.jpa_entity import JpaEntity
from nts.arc.layer.infra.data.entity.tenant_jpa_entity import TenantJpaEntity


class CommandProxy:
    def __init__(self, entity_manager: Any = None, jpa_helper: Any = None) -> None:
        self.entityManager = entity_manager
        self.jpaHelper = jpa_helper
        # shared in-memory store: type -> {key: entity}
        if entity_manager is not None and hasattr(entity_manager, "store"):
            self._store = entity_manager.store
        else:
            self._store: dict[type, dict[Any, Any]] = {}

    def _prepareForInsert(self, entity: Any) -> None:
        if isinstance(entity, TenantJpaEntity):
            entity.applyInsertMeta()
        if isinstance(entity, ContractTenantJpaEntity):
            entity.applyContractOnInsert()

    def insert(self, entity: Any) -> None:
        self._prepareForInsert(entity)
        self.persist(entity)

    def persist(self, entity: Any) -> None:
        key = entity.getKey() if isinstance(entity, JpaEntity) else getattr(entity, "id", id(entity))
        bucket = self._store.setdefault(type(entity), {})
        bucket[key] = entity
        if self.entityManager is not None and hasattr(self.entityManager, "persist"):
            self.entityManager.persist(entity)

    def insertAll(self, entities: Collection[Any]) -> None:
        for e in entities:
            self.insert(e)

    def update(self, entity: Any) -> None:
        if isinstance(entity, TenantJpaEntity):
            entity.dirtying()
        if isinstance(entity, ContractTenantJpaEntity):
            entity.applyContractOnUpdate()
        self.persist(entity)

    def remove(self, entity: Any) -> None:
        key = entity.getKey() if isinstance(entity, JpaEntity) else getattr(entity, "id", id(entity))
        bucket = self._store.get(type(entity), {})
        bucket.pop(key, None)
        if self.entityManager is not None and hasattr(self.entityManager, "remove"):
            self.entityManager.remove(entity)
