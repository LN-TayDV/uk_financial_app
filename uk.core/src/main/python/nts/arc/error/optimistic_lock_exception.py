"""nts.arc.error.OptimisticLockException."""
from __future__ import annotations

from nts.arc.error.error_message import ErrorMessage, I18NErrorMessage, RawErrorMessage
from nts.arc.error.throwable_analyzer import ThrowableAnalyzer


class OptimisticLockException(Exception):
    def __init__(self, error_message: ErrorMessage | None = None) -> None:
        if error_message is None:
            self._error_message: ErrorMessage = I18NErrorMessage("Msg_1528")
        else:
            self._error_message = error_message
        super().__init__(self.getMessage())

    def getMessage(self) -> str:
        return self._error_message.getMessage()

    def getMessageId(self) -> str:
        if isinstance(self._error_message, RawErrorMessage):
            return ""
        getter = getattr(self._error_message, "getMessageId", None)
        return getter() if callable(getter) else ""

    @staticmethod
    def takeFrom(error: BaseException | None) -> OptimisticLockException | None:
        if error is None:
            return None
        return ThrowableAnalyzer(error).findByClass(OptimisticLockException)
