"""nts.arc.i18n.resource."""
from __future__ import annotations

from nts.arc.i18n.resource.i18n_resource_content_processor import I18NResourceContentProcessor
from nts.arc.i18n.resource.i18n_resource_type import I18NResourceType
from nts.arc.i18n.resource.i18n_resources_customized import I18NResourcesCustomized
from nts.arc.i18n.resource.i18n_resources_default import I18NResourcesDefault
from nts.arc.i18n.resource.language_master_dto import LanguageMasterDto
from nts.arc.i18n.resource.language_master_repository import LanguageMasterRepository
from nts.arc.i18n.resource.platform_i18n_resources import PlatformI18nResources

__all__ = [
    "I18NResourceContentProcessor",
    "I18NResourceType",
    "I18NResourcesCustomized",
    "I18NResourcesDefault",
    "LanguageMasterDto",
    "LanguageMasterRepository",
    "PlatformI18nResources",
]
