"""nts.arc.task.entity.CisdtAsyncTaskAbort — CISDT_ASYNC_TASK_ABORT row DTO."""
from __future__ import annotations

from dataclasses import dataclass, field
from decimal import Decimal
from typing import TYPE_CHECKING, Any, Optional

if TYPE_CHECKING:
    from nts.arc.task.entity.cisdt_async_task import CisdtAsyncTask


@dataclass
class CisdtAsyncTaskAbort:
    taskId: str = ""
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
    errorType: Decimal = field(default_factory=lambda: Decimal("0"))
    messageId: Optional[str] = None
    errorMessage: Optional[str] = None
    task: Optional["CisdtAsyncTask"] = None

    def getTaskId(self) -> str:
        return self.taskId

    def setTaskId(self, value: str) -> None:
        self.taskId = value

    def getErrorType(self) -> Decimal:
        return self.errorType

    def setErrorType(self, value: Decimal | int) -> None:
        self.errorType = Decimal(value)

    def getMessageId(self) -> Optional[str]:
        return self.messageId

    def setMessageId(self, value: Optional[str]) -> None:
        self.messageId = value

    def getErrorMessage(self) -> Optional[str]:
        return self.errorMessage

    def setErrorMessage(self, value: Optional[str]) -> None:
        self.errorMessage = value
