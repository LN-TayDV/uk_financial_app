"""nts.arc.i18n.I18NResources."""
from __future__ import annotations

from typing import Optional, Protocol, runtime_checkable


@runtime_checkable
class I18NResources(Protocol):
    def localize(self, resource_id: str, params: list[str] | None = None) -> Optional[str]: ...

    def getRawContent(self, message_id: str) -> Optional[str]: ...

    def refreshIfRequired(self) -> None: ...


class FallbackI18NResources:
    def refreshIfRequired(self) -> None:
        return None

    def localize(self, resource_id: str, params: list[str] | None = None) -> Optional[str]:
        params = params or []
        if not params:
            return resource_id
        return resource_id + str(params)

    def getRawContent(self, message_id: str) -> Optional[str]:
        return message_id
