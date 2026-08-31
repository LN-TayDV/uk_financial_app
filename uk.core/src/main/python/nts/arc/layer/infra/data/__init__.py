"""nts.arc.layer.infra.data — JPA-style primary API surface (in-memory)."""
from __future__ import annotations

from nts.arc.layer.infra.data.db_consts import DbConsts
from nts.arc.layer.infra.data.default_entity_manager_loader import DefaultEntityManagerLoader
from nts.arc.layer.infra.data.entity_manager_loader import EntityManagerLoader
from nts.arc.layer.infra.data.jpa_repository import InMemoryEntityManager, JpaRepository

__all__ = [
    "DbConsts",
    "DefaultEntityManagerLoader",
    "EntityManagerLoader",
    "InMemoryEntityManager",
    "JpaRepository",
]
