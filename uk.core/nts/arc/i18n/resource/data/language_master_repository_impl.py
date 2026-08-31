"""nts.arc.i18n.resource.data.LanguageMasterRepositoryImpl."""
from __future__ import annotations

from nts.arc.i18n.resource.language_master_dto import LanguageMasterDto


class LanguageMasterRepositoryImpl:
    def __init__(self, languages: list[LanguageMasterDto] | None = None) -> None:
        self._languages = list(
            languages
            or [
                LanguageMasterDto("ja", "ja", "日本語"),
                LanguageMasterDto("en", "en", "English"),
                LanguageMasterDto("vi", "vi", "Tiếng Việt"),
            ]
        )

    def getSystemLanguages(self) -> list[LanguageMasterDto]:  # noqa: N802
        return list(self._languages)

