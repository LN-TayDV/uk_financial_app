"""nts.arc.layer.ws.exception.ServerBusinessError."""
from __future__ import annotations

from typing import Any

from nts.arc.error.business_exception import BusinessException
from nts.arc.layer.ws.exception.server_error import ServerError


class ServerBusinessError(ServerError):
    """User-facing business error payload (Vietnamese-friendly message passthrough)."""

    def __init__(self, ex: BusinessException) -> None:
        super().__init__(ex)
        self.message = ex.getMessage()
        self.message_id = ex.getMessageId()
        self.parameter_ids = list(ex.getParameters())
        self.supplements: dict[str, Any] = dict(ex.supplements)
        self._is_business_exception = True

    def getMessage(self) -> str:
        return self.message

    def getMessageId(self) -> str:
        return self.message_id

    def getParameterIds(self) -> list[str]:
        return self.parameter_ids

    def getSupplements(self) -> dict[str, Any]:
        return self.supplements

    def getResponseStatus(self) -> int:
        return 200
