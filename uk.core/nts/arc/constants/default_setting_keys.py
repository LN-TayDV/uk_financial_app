"""nts.arc.constants.DefaultSettingKeys — guest/default tenant keys."""
from __future__ import annotations


class DefaultSettingKeys:
    CONTRACT_CODE = "000000000000"
    COMPANY_CODE = "0000"
    COMPANY_ID = "00000000000000001"

    def __init__(self) -> None:
        raise TypeError("DefaultSettingKeys is a constants holder")
