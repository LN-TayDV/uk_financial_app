"""nts.arc.spring.boot.AsyncConfiguration — shell."""
from __future__ import annotations

from nts.arc.spring.boot.properties.arc_properties import ArcProperties


class AsyncConfiguration:
    """Java async executor beans shell."""

    def corePoolSize(self, properties: ArcProperties | None = None) -> int:
        props = properties or ArcProperties()
        return props.async_.core_pool_size
