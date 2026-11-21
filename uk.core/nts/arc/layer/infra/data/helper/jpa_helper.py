"""nts.arc.layer.infra.data.helper.JPAHelper."""
from __future__ import annotations

from typing import Any, Protocol, runtime_checkable


@runtime_checkable
class JPAHelper(Protocol):
    def applyTenantFilter(self, query: Any) -> Any: ...
