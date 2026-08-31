"""nts.arc.i18n.resource.data."""
from __future__ import annotations

from nts.arc.i18n.resource.data.cisct_i18n_resource import CisctI18NResource, CisctI18NResourcePK
from nts.arc.i18n.resource.data.cisdt_i18n_resource_ver import CisdtI18NResourceVer, CisdtI18NResourceVerPK
from nts.arc.i18n.resource.data.cismt_i18n_resource_cus import CismtI18NResourceCus, CismtI18NResourceCusPK
from nts.arc.i18n.resource.data.jpa_i18n_resources_repository import JpaI18NResourcesRepository
from nts.arc.i18n.resource.data.language_master import LanguageMaster
from nts.arc.i18n.resource.data.language_master_repository_impl import LanguageMasterRepositoryImpl

__all__ = [
    "CisctI18NResource",
    "CisctI18NResourcePK",
    "CisdtI18NResourceVer",
    "CisdtI18NResourceVerPK",
    "CismtI18NResourceCus",
    "CismtI18NResourceCusPK",
    "JpaI18NResourcesRepository",
    "LanguageMaster",
    "LanguageMasterRepositoryImpl",
]
