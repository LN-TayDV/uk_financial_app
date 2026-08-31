"""nts.arc.error.ErrorMessage — message carriers for BusinessException."""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Protocol, runtime_checkable


@runtime_checkable
class ErrorMessage(Protocol):
    def getMessage(self) -> str: ...

    def getParameters(self) -> list[str]: ...


@dataclass(slots=True)
class RawErrorMessage:
    value: object

    def getMessage(self) -> str:
        return str(self.value)

    def getParameters(self) -> list[str]:
        return []

    def getMessageId(self) -> str:
        return ""


@dataclass(slots=True)
class I18NErrorMessage:
    message_id: str
    parameters: list[str] = field(default_factory=list)
    rendered: str | None = None

    def getMessage(self) -> str:
        if self.rendered is not None:
            return self.rendered
        if self.parameters:
            return f"{self.message_id}:{','.join(self.parameters)}"
        return self.message_id

    def getMessageId(self) -> str:
        return self.message_id

    def getParameters(self) -> list[str]:
        return list(self.parameters)
