"""nts.arc.layer.infra.data.entity.TenantJpaEntity."""
from __future__ import annotations

from typing import Any

from nts.arc.layer.infra.data.entity.jpa_entity import JpaEntity


class TenantJpaEntity(JpaEntity):
    def __init__(self) -> None:
        self.insDate: Any = None
        self.insCcd: str | None = None
        self.insScd: str | None = None
        self.insPg: str | None = None
        self.updDate: Any = None
        self.updCcd: str | None = None
        self.updScd: str | None = None
        self.updPg: str | None = None

    def applyInsertMeta(self) -> None:
        try:
            from nts.arc.context.app_context import AppContext
            from nts.arc.time.general_date_time import GeneralDateTime

            user = AppContext.user()
            now = GeneralDateTime.now()
            self.insDate = now
            self.updDate = now
            self.insCcd = user.companyCode()
            self.insScd = user.employeeCode()
            self.insPg = user.programId()
            self.updCcd = self.insCcd
            self.updScd = self.insScd
            self.updPg = self.insPg
        except Exception:
            pass

    def dirtying(self) -> None:
        try:
            from nts.arc.context.app_context import AppContext
            from nts.arc.time.general_date_time import GeneralDateTime

            user = AppContext.user()
            self.updDate = GeneralDateTime.now()
            self.updCcd = user.companyCode()
            self.updScd = user.employeeCode()
            self.updPg = user.programId()
        except Exception:
            pass
