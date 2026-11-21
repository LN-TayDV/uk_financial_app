"""nts.arc.i18n.resource.container.I18NResourceItem."""
from __future__ import annotations

from typing import Protocol, runtime_checkable

from nts.arc.i18n.resource.i18n_resource_type import I18NResourceType


@runtime_checkable
class I18NResourceItem(Protocol):
    def identifier(self) -> str: ...

    def content(self) -> str: ...

    def resourceType(self) -> I18NResourceType: ...
