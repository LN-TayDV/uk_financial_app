"""nts.arc.layer.ws.exception.WebApiError."""
from __future__ import annotations

from nts.arc.layer.ws.exception.not_found_exception import NotFoundException
from nts.arc.layer.ws.exception.server_error import ServerError


class WebApiError(ServerError):
    def __init__(self, ex: BaseException, *, not_found: bool, json_error: bool) -> None:
        super().__init__(ex)
        self.not_found = not_found
        self.json_error = json_error
        self.detail_message = str(ex)

    def getDetailMessage(self) -> str:
        return self.detail_message

    @staticmethod
    def checkIfWebApiError(ex: BaseException) -> WebApiError | None:
        if isinstance(ex, NotFoundException):
            return WebApiError(ex, not_found=True, json_error=False)
        # JSON decode / schema errors
        name = type(ex).__name__
        if "JSON" in name or "Databind" in name or "ValidationError" in name:
            return WebApiError(ex, not_found=False, json_error=True)
        return None

