"""nts.arc.layer.infra.data.helper.JpaEntityUtil."""
from __future__ import annotations

from typing import Any

from nts.arc.layer.infra.data.helper.jpa_entity_metadata import JpaEntityMetadata


class JpaEntityUtil:
    @staticmethod
    def metadataOf(entity: Any) -> JpaEntityMetadata:  # noqa: N802
        cls = entity if isinstance(entity, type) else type(entity)
        return JpaEntityMetadata.of(cls)


    @staticmethod
    def primaryKey(entity: Any) -> Any:  # noqa: N802
        getter = getattr(entity, "getKey", None)
        if callable(getter):
            return getter()
        return getattr(entity, "id", None)

