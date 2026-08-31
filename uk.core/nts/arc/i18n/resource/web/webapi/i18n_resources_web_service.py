"""nts.arc.i18n.resource.web.webapi.I18NResourcesWebService — stub."""
from __future__ import annotations

from typing import Any


class I18NResourcesWebService:
    """Java REST i18n resources — Python stub returning empty maps."""

    VERSION = "00000000000000"

    def getResources(
        self,
        company_id: str | None = None,
        language_id: str | None = None,
        system_id: str = "COM",
    ) -> dict[str, Any]:
        return {"version": self.VERSION, "resources": {}, "languageId": language_id or "ja"}
