"""nts.arc.i18n.LanguageConsts — default language / guest program ids."""
from __future__ import annotations

from nts.arc.constants.default_setting_keys import DefaultSettingKeys


class LanguageConsts:
    DEFAULT_LANGUAGE_ID = "ja"
    GUEST_COMPANY_CODE = DefaultSettingKeys.COMPANY_CODE
    GUEST_PROGRAM_ID = "KDL024"

    def __init__(self) -> None:
        raise TypeError("LanguageConsts is a constants holder")
