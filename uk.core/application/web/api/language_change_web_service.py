"""application.web.api.LanguageChangeWebService — Java path parity."""
from __future__ import annotations

from typing import Any


class LanguageChangeWebService:
    def changeLanguage(self, language_id: str) -> dict[str, Any]:
        return {"languageId": language_id, "changed": True}

    def updateUserLanguage(self, body: dict[str, Any] | None = None) -> dict[str, Any]:
        return {"updated": True, "request": body if body is not None else {}}
