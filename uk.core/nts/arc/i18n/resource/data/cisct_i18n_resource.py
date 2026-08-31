"""nts.arc.i18n.resource.data.CisctI18NResource — JPA entity shell."""
from __future__ import annotations

from dataclasses import dataclass


@dataclass
class CisctI18NResourcePK:
    languageId: str = ""
    resourceId: str = ""


@dataclass
class CisctI18NResource:
    pk: CisctI18NResourcePK | None = None
    content: str = ""
    resourceType: int = 0
