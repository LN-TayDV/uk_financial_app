"""nts.arc.layer.ws.exception.DeadLockError."""
from __future__ import annotations

from nts.arc.layer.ws.exception.server_error import ServerError
from nts.arc.task.tran.dead_lock import DeadLock


class DeadLockError(ServerError):
    def __init__(self, ex: BaseException) -> None:
        super().__init__(ex)
        self.is_dead_lock = True
        self.error_message = "Xung đột giao dịch (deadlock). Vui lòng thử lại."

    @staticmethod
    def checkIfDeadLock(throwable: BaseException) -> DeadLockError | None:
        if isinstance(throwable, Exception) and DeadLock.isSQLDeadLock(throwable):
            return DeadLockError(throwable)
        return None

