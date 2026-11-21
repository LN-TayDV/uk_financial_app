"""nts.arc.error.BusinessException — business error with message id + supplements."""
from __future__ import annotations

from typing import Any, Iterable

from nts.arc.error.error_message import ErrorMessage, I18NErrorMessage, RawErrorMessage
from nts.arc.error.throwable_analyzer import ThrowableAnalyzer


class BusinessException(Exception):
    def __init__(
        self,
        message: str | ErrorMessage | None = None,
        *parameter_ids: str,
        message_id: str | None = None,
        parameters: list[str] | None = None,
        supplements: dict[str, Any] | None = None,
    ) -> None:
        if isinstance(message, (RawErrorMessage, I18NErrorMessage)):
            self._error_message = message
        elif message_id is not None:
            self._error_message = I18NErrorMessage(message_id, list(parameters or []))
        elif isinstance(message, str):
            params = list(parameter_ids) if parameter_ids else list(parameters or [])
            self._error_message = I18NErrorMessage(message, params)
        else:
            self._error_message = RawErrorMessage(message or "BUSINESS_ERROR")
        self.supplements: dict[str, Any] = dict(supplements or {})
        super().__init__(self.getMessage())

    def getMessage(self) -> str:
        return self._error_message.getMessage()

    def getMessageId(self) -> object | str:
        getter = getattr(self._error_message, "getMessageId", None)
        return getter() if callable(getter) else ""

    def getParameters(self) -> list[str]:
        return self._error_message.getParameters()

    def setSupplement(self, key: str, value: Any) -> BusinessException:
        self.supplements[key] = value
        return self

    def setSuppliment(self, key: str, value: Any) -> BusinessException:
        """Java typo parity — delegates to setSupplement."""
        return self.setSupplement(key, value)

    @property
    def code(self) -> object | str:
        mid = self.getMessageId()
        return mid or "BUSINESS_ERROR"

    @staticmethod
    def takeFrom(error: BaseException | None) -> BusinessException | None:
        if error is None:
            return None
        found = ThrowableAnalyzer(error).findByClass(BusinessException)
        if found is not None and isinstance(found, BundledBusinessException):
            return None
        return found


class BundledBusinessException(BusinessException):
    """Multiple business errors bundled into one throw."""

    def __init__(self, errors: list[BusinessException] | None = None) -> None:
        self.errors = list(errors or [])
        first = self.errors[0] if self.errors else None
        super().__init__(
            message_id=first.getMessageId() if first else "BUNDLED_BUSINESS_ERROR",
            parameters=first.getParameters() if first else None,
        )

    @staticmethod
    def newInstance() -> BundledBusinessException:
        return BundledBusinessException([])

    @staticmethod
    def takeFrom(error: BaseException | None) -> BundledBusinessException | None:  # type: ignore[override]
        if error is None:
            return None
        return ThrowableAnalyzer(error).findByClass(BundledBusinessException)

    def add(self, error: BusinessException) -> BundledBusinessException:
        self.errors.append(error)
        return self

    def addMessage(self, message: str | ErrorMessage | BusinessException | list, *parameter_ids: str) -> BundledBusinessException:
        if isinstance(message, BusinessException):
            return self.add(message)
        if isinstance(message, list):
            for m in message:
                self.addMessage(m)
            return self
        if isinstance(message, str):
            return self.add(BusinessException(message, *parameter_ids))
        return self.add(BusinessException(message))

    def addMessages(self, *message_ids: str | list) -> BundledBusinessException:
        if len(message_ids) == 1 and isinstance(message_ids[0], list):
            items: Iterable = message_ids[0]
            for mid in items:
                if isinstance(mid, BusinessException):
                    self.add(mid)
                elif isinstance(mid, str):
                    self.add(BusinessException(mid))
                else:
                    self.add(BusinessException(mid))
            return self
        for mid in message_ids:
            self.add(BusinessException(str(mid)))
        return self

    def indexOf(self, messageId: str) -> int:
        for i, e in enumerate(self.errors):
            if e.getMessageId() == messageId:
                return i
        return -1

    def contain(self, messageId: str) -> bool:
        return self.indexOf(messageId) >= 0

    def getMessage(self) -> str:
        return "".join(e.getMessage() + "\n" for e in self.errors)

    def getMessageId(self, index: int | None = None) -> str | list[str]:  # type: ignore[override]
        if index is None:
            seen: list[str] = []
            for e in self.errors:
                mid = e.getMessageId()
                if mid and mid not in seen:
                    seen.append(mid)
            return seen
        if not self.errors or index < 0 or index >= len(self.errors):
            return ""
        return self.errors[index].getMessageId()

    def cloneExceptions(self) -> list[BusinessException]:
        return list(self.errors)

    def throwExceptions(self) -> None:
        raise self
