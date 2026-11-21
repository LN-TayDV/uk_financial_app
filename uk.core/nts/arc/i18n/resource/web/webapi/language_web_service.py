"""nts.arc.i18n.resource.web.webapi.LanguageWebService — findall languages stub."""
from __future__ import annotations

from typing import Any

from nts.arc.i18n.resource.language_master_dto import LanguageMasterDto

_DEFAULT_LANGUAGES: list[LanguageMasterDto] = [
    LanguageMasterDto("vi", "vi", "Tiếng Việt"),
    LanguageMasterDto("en", "en", "English"),
    LanguageMasterDto("ja", "ja", "日本語"),
]


class LanguageWebService:
    """Stub for Java LanguageWebService#getSystemLanguages (POST /language/findall)."""

    def __init__(self, languages: list[LanguageMasterDto] | None = None) -> None:
        self._languages = list(languages or _DEFAULT_LANGUAGES)

    def getSystemLanguages(self) -> list[dict[str, Any]]:
        return [lang.toDict() for lang in self._languages]

    def findall(self) -> list[dict[str, Any]]:
        """HTTP surface `/language/findall` — same payload as getSystemLanguages."""
        return self.getSystemLanguages()
