"""nts.arc.i18n.resource.container.ProgramResourceItem."""
from __future__ import annotations

from dataclasses import dataclass

from nts.arc.i18n.resource.i18n_resource_type import I18NResourceType


@dataclass(frozen=True, slots=True)
class ProgramResourceItem:
    id: str
    text: str
    programId: str

    def identifier(self) -> str:
        return self.id

    def content(self) -> str:
        return self.text

    def resourceType(self) -> I18NResourceType:
        return I18NResourceType.ITEM_NAME

    def programId_(self) -> str:
        return self.programId
