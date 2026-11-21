"""nts.arc.task.entity.CisdtAsyncTaskData — CISDT_ASYNC_TASK_DATA row DTO."""
from __future__ import annotations

from dataclasses import dataclass, field
from decimal import Decimal
from typing import Any, Optional

from nts.arc.task.entity.cisdt_async_task_data_id import CisdtAsyncTaskDataId


@dataclass
class CisdtAsyncTaskData:
    id: Optional[CisdtAsyncTaskDataId] = None
    insDate: Any = None
    insCcd: Optional[str] = None
    insScd: Optional[str] = None
    insPg: Optional[str] = None
    updDate: Any = None
    updCcd: Optional[str] = None
    updScd: Optional[str] = None
    updPg: Optional[str] = None
    exclusVer: Decimal = field(default_factory=lambda: Decimal("0"))
    contractCd: str = ""
    value: str = ""

    def getId(self) -> Optional[CisdtAsyncTaskDataId]:
        return self.id

    def setId(self, value: CisdtAsyncTaskDataId) -> None:
        self.id = value

    def getValue(self) -> str:
        return self.value

    def setValue(self, value: str) -> None:
        self.value = value
