"""nts.arc.i18n.resource.data.LanguageMaster — CISCT_I18N_LANGUAGE entity shell."""
from __future__ import annotations

from typing import Any, Optional


class LanguageMaster:
    """JPA entity port: CISCT_I18N_LANGUAGE (Django ORM SoT may replace later)."""

    TABLE_NAME = "CISCT_I18N_LANGUAGE"

    def __init__(
        self,
        languageId: str = "",
        languageCode: str = "",
        languageName: str = "",
    ) -> None:
        self.languageId = languageId
        self.languageCode = languageCode
        self.languageName = languageName

    def getLanguageId(self) -> str:
        return self.languageId

    def setLanguageId(self, languageId: str) -> None:
        self.languageId = languageId

    def getLanguageCode(self) -> str:
        return self.languageCode

    def setLanguageCode(self, languageCode: str) -> None:
        self.languageCode = languageCode

    def getLanguageName(self) -> str:
        return self.languageName

    def setLanguageName(self, languageName: str) -> None:
        self.languageName = languageName

    def toDto(self) -> dict[str, Any]:
        return {
            "languageId": self.languageId,
            "languageCode": self.languageCode,
            "languageName": self.languageName,
        }

    @staticmethod
    def fromRow(row: Optional[dict[str, Any]]) -> Optional["LanguageMaster"]:
        if not row:
            return None
        return LanguageMaster(
            languageId=str(row.get("LANGUAGE_ID") or row.get("languageId") or ""),
            languageCode=str(row.get("LANGUAGE_CODE") or row.get("languageCode") or ""),
            languageName=str(row.get("LANGUAGE_NAME") or row.get("languageName") or ""),
        )
