"""nts.arc.i18n — i18n core + LanguageWebService under resource.web.webapi."""
from __future__ import annotations

from nts.arc.i18n.i18n_resources import FallbackI18NResources, I18NResources
from nts.arc.i18n.i18n_text import I18NText
from nts.arc.i18n.i18n_text_parameter import I18NTextParameter
from nts.arc.i18n.id_i18n_text_parameter import IdI18NTextParameter
from nts.arc.i18n.language_consts import LanguageConsts
from nts.arc.i18n.raw_i18n_text_parameter import RawI18NTextParameter
from nts.arc.i18n.resource.web.webapi import (
    I18NResourcesWebService,
    LanguageMasterDto,
    LanguageWebService,
)

__all__ = [
    "FallbackI18NResources",
    "I18NResources",
    "I18NResourcesWebService",
    "I18NText",
    "I18NTextParameter",
    "IdI18NTextParameter",
    "LanguageConsts",
    "LanguageMasterDto",
    "LanguageWebService",
    "RawI18NTextParameter",
]
