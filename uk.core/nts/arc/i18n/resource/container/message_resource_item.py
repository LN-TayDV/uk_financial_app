"""nts.arc.i18n.resource.container.MessageResourceItem."""
from __future__ import annotations

from dataclasses import dataclass

from nts.arc.i18n.resource.i18n_resource_type import I18NResourceType


@dataclass(frozen=True, slots=True)
class MessageResourceItem:
    id: str
    text: str

    def identifier(self) -> str:
        return self.id

    def content(self) -> str:
        return self.text

    def resourceType(self) -> I18NResourceType:
        return I18NResourceType.MESSAGE
