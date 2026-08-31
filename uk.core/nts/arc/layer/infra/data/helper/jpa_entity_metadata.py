"""nts.arc.layer.infra.data.helper.JpaEntityMetadata."""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


@dataclass
class JpaEntityMetadata:
    entity_class: type
    table_name: str = ""
    id_fields: list[str] = field(default_factory=list)
    columns: dict[str, str] = field(default_factory=dict)

    @staticmethod
    def of(entity_class: type) -> "JpaEntityMetadata":
        table = getattr(entity_class, "__tablename__", entity_class.__name__)
        return JpaEntityMetadata(entity_class=entity_class, table_name=str(table))

    def getAttribute(self, name: str) -> Any:  # noqa: N802
        return self.columns.get(name)

