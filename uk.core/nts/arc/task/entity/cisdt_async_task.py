"""nts.arc.task.entity.CisdtAsyncTask — CISDT_ASYNC_TASK row DTO."""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime
from decimal import Decimal
from typing import TYPE_CHECKING, Any, Optional

if TYPE_CHECKING:
    from nts.arc.task.entity.cisdt_async_task_abort import CisdtAsyncTaskAbort


@dataclass
class CisdtAsyncTask:
    taskId: str = ""
    insDate: Optional[datetime] = None
    insCcd: Optional[str] = None
    insScd: Optional[str] = None
    insPg: Optional[str] = None
    updDate: Optional[datetime] = None
    updCcd: Optional[str] = None
    updScd: Optional[str] = None
    updPg: Optional[str] = None
    exclusVer: Decimal = field(default_factory=lambda: Decimal("0"))
    contractCd: str = ""
    taskSts: Decimal = field(default_factory=lambda: Decimal("1"))
    createdAt: Any = None
    startedAt: Any = None
    finishedAt: Any = None
    abort: Optional["CisdtAsyncTaskAbort"] = None

    def getTaskId(self) -> str:
        return self.taskId

    def setTaskId(self, value: str) -> None:
        self.taskId = value

    def getTaskSts(self) -> Decimal:
        return self.taskSts

    def setTaskSts(self, value: Decimal | int) -> None:
        self.taskSts = Decimal(value)

    def getCreatedAt(self) -> Any:
        return self.createdAt

    def setCreatedAt(self, value: Any) -> None:
        self.createdAt = value

    def getStartedAt(self) -> Any:
        return self.startedAt

    def setStartedAt(self, value: Any) -> None:
        self.startedAt = value

    def getFinishedAt(self) -> Any:
        return self.finishedAt

    def setFinishedAt(self, value: Any) -> None:
        self.finishedAt = value

    def getAbort(self) -> Optional["CisdtAsyncTaskAbort"]:
        return self.abort

    def setAbort(self, value: Optional["CisdtAsyncTaskAbort"]) -> None:
        self.abort = value
