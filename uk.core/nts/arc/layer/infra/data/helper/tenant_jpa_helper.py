"""nts.arc.layer.infra.data.helper.TenantJpaHelper."""
from __future__ import annotations

from typing import Any


class TenantJpaHelper:
    def __init__(self, tenant_id: str | None = None) -> None:
        self.tenant_id = tenant_id

    def applyTenantFilter(self, query: Any) -> Any:  # noqa: N802
        return query

