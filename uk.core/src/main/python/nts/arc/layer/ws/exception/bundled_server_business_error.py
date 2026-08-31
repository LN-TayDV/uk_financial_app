"""nts.arc.layer.ws.exception.BundledServerBusinessError."""
from __future__ import annotations

from nts.arc.error.business_exception import BundledBusinessException
from nts.arc.layer.ws.exception.server_business_error import ServerBusinessError
from nts.arc.layer.ws.exception.server_error import ServerError


class BundledServerBusinessError(ServerError):
    def __init__(self, ex: BundledBusinessException) -> None:
        super().__init__(ex)
        self.message = ex.getMessage()
        self.errors = [ServerBusinessError(e) for e in ex.cloneExceptions()]
        self._is_business_exception = True

    def getMessage(self) -> str:
        return self.message

    def getErrors(self) -> list[ServerBusinessError]:
        return self.errors

    def getResponseStatus(self) -> int:
        return 200
