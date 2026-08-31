"""nts.arc.layer.infra.data.DefaultEntityManagerLoader."""
from __future__ import annotations

from typing import Any


class DefaultEntityManagerLoader:
    def __init__(self, entity_manager: Any = None) -> None:
        self._em = entity_manager

    def getEntityManager(self) -> Any:
        return self._em
