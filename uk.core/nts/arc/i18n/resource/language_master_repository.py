"""nts.arc.i18n.resource.LanguageMasterRepository."""
from __future__ import annotations

from typing import Protocol, runtime_checkable

from nts.arc.i18n.resource.language_master_dto import LanguageMasterDto


@runtime_checkable
class LanguageMasterRepository(Protocol):
    def getSystemLanguages(self) -> list[LanguageMasterDto]: ...
