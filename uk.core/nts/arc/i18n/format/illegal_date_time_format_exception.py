"""nts.arc.i18n.format.IllegalDateTimeFormatException."""
from __future__ import annotations


class IllegalDateTimeFormatException(Exception):
    def __init__(self, message: str | BaseException | None = None) -> None:
        if isinstance(message, BaseException):
            super().__init__(str(message))
            self.__cause__ = message
        elif message is None:
            super().__init__()
        else:
            super().__init__(message)
