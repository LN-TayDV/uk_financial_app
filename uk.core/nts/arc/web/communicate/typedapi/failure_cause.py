"""nts.arc.web.communicate.typedapi.FailureCause."""
from __future__ import annotations

from dataclasses import dataclass
from enum import Enum
from typing import Callable, Optional


class CauseType(Enum):
    LOW_LEVEL_EXCEPTION = "LOW_LEVEL_EXCEPTION"
    CONNECT_TIMEOUT = "CONNECT_TIMEOUT"
    INVALID_ENTITY_FORMAT = "INVALID_ENTITY_FORMAT"
    COULD_NOT_MAP = "COULD_NOT_MAP"
    UNEXPECTED_STATUS_CODE = "UNEXPECTED_STATUS_CODE"


@dataclass
class FailureCause:
    causeType: CauseType
    exception: Optional[BaseException] = None
    responseText: str = ""
    actualStatusCode: int = 0

    @staticmethod
    def lowLevelException(exception: BaseException) -> FailureCause:
        return FailureCause(CauseType.LOW_LEVEL_EXCEPTION, exception)

    @staticmethod
    def connectTimeout() -> FailureCause:
        return FailureCause(CauseType.CONNECT_TIMEOUT)

    @staticmethod
    def invalidEntityFormat(exception: BaseException, responseText: str) -> FailureCause:
        return FailureCause(CauseType.INVALID_ENTITY_FORMAT, exception, responseText)

    @staticmethod
    def couldNotMap(exception: BaseException, responseText: str) -> FailureCause:
        return FailureCause(CauseType.COULD_NOT_MAP, exception, responseText)

    @staticmethod
    def unexpectedStatusCode(code: int, responseText: str) -> FailureCause:
        return FailureCause(CauseType.UNEXPECTED_STATUS_CODE, None, responseText, code)

    def ifConnectTimeout(self, handler: Callable[[], None]) -> FailureCause:
        if self.causeType == CauseType.CONNECT_TIMEOUT:
            handler()
        return self

    def ifUnexpectedStatusCode(self, handler: Callable[[], None]) -> FailureCause:
        if self.causeType == CauseType.UNEXPECTED_STATUS_CODE:
            handler()
        return self

    def throwException(self) -> None:
        raise RuntimeError(str(self))
