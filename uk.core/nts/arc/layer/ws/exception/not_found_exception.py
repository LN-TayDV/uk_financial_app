"""nts.arc.layer.ws.exception.NotFoundException."""
from __future__ import annotations


class NotFoundException(RuntimeError):
    def __init__(self, message: str = "Không tìm thấy tài nguyên.", cause: BaseException | None = None) -> None:
        super().__init__(message)
        if cause is not None:
            self.__cause__ = cause
