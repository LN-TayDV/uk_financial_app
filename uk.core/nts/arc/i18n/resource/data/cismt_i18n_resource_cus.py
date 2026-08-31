"""nts.arc.i18n.resource.data.CismtI18NResourceCus — JPA entity shell."""
from __future__ import annotations

from dataclasses import dataclass


@dataclass
class CismtI18NResourceCusPK:
    companyId: str = ""
    languageId: str = ""
    resourceId: str = ""


@dataclass
class CismtI18NResourceCus:
    pk: CismtI18NResourceCusPK | None = None
    content: str = ""
