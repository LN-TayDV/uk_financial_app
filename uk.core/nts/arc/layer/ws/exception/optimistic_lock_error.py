"""nts.arc.layer.ws.exception.OptimisticLockError."""
from __future__ import annotations

from nts.arc.layer.ws.exception.server_error import ServerError


class OptimisticLockError(ServerError):
    def __init__(self, ex: BaseException) -> None:
        super().__init__(ex)
        self.optimistic_lock = True
        self.message = str(ex) or "Dữ liệu đã bị thay đổi bởi người khác. Vui lòng tải lại."

    def getMessage(self) -> str:
        return self.message

    def getResponseStatus(self) -> int:
        return 200
