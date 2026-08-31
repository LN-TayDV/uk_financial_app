"""nts.arc.layer.infra.data.entity.ContractTenantJpaEntity."""
from __future__ import annotations

from nts.arc.constants.default_setting_keys import DefaultSettingKeys
from nts.arc.layer.infra.data.entity.tenant_jpa_entity import TenantJpaEntity


class ContractTenantJpaEntity(TenantJpaEntity):
    def __init__(self) -> None:
        super().__init__()
        self.contractCd: str | None = None

    def applyContractOnInsert(self) -> None:
        if self.contractCd is None:
            try:
                from nts.arc.context.app_context import AppContext

                self.contractCd = AppContext.user().contractCode()
            except Exception:
                self.contractCd = DefaultSettingKeys.CONTRACT_CODE

    def applyContractOnUpdate(self) -> None:
        if self.contractCd is None:
            self.contractCd = DefaultSettingKeys.CONTRACT_CODE
