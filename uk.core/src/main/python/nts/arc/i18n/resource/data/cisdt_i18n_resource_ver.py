"""nts.arc.i18n.resource.data.CisdtI18NResourceVer — JPA entity shell."""
from __future__ import annotations

from dataclasses import dataclass


@dataclass
class CisdtI18NResourceVerPK:
    companyId: str = ""
    languageId: str = ""


@dataclass
class CisdtI18NResourceVer:
    pk: CisdtI18NResourceVerPK | None = None
    version: str = ""
