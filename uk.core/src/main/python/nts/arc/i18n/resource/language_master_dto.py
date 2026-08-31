"""nts.arc.i18n.resource.LanguageMasterDto."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True, slots=True)
class LanguageMasterDto:
    languageId: str
    languageCode: str
    languageName: str

    def toDict(self) -> dict[str, Any]:
        return {
            "languageId": self.languageId,
            "languageCode": self.languageCode,
            "languageName": self.languageName,
        }
