"""nts.arc.layer.ws.exception.ServerError."""
from __future__ import annotations

import traceback

from nts.arc.time.general_date_time import GeneralDateTime


class ServerError:
    EXPOSES_DETAILS_OF_ERROR = False
    # Java typo parity
    EXPOSES_DEFAILS_OF_ERROR = False

    def __init__(self, ex: BaseException) -> None:
        expose = ServerError.EXPOSES_DETAILS_OF_ERROR or ServerError.EXPOSES_DEFAILS_OF_ERROR
        if expose:
            self.error_message = str(ex) or "error"
            self.stack_trace = "".join(traceback.format_exception(type(ex), ex, ex.__traceback__))
        else:
            self.error_message = "error"
            self.stack_trace = "stacktrace"
        self.at_time = GeneralDateTime.now()
        self._is_business_exception = False

    @property
    def isBusinessException(self) -> bool:
        return self._is_business_exception

    def getErrorMessage(self) -> str:
        return self.error_message

    def getStackTrace(self) -> str:
        return self.stack_trace

    def getAtTime(self) -> GeneralDateTime:
        return self.at_time

    def getResponseStatus(self) -> int:
        return 500

