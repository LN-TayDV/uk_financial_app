"""nts.arc.primitive.PrimitiveValueConstraintException — Java path parity."""
from __future__ import annotations

from typing import Any


class PrimitiveValueConstraintException(RuntimeError):
    def __init__(
        self,
        message: str | None = None,
        *,
        pv_class: type | None = None,
        message_id: str | None = None,
        params: list[str] | None = None,
    ) -> None:
        self.messageId = message_id
        self.params = list(params or [])
        self.pvClass = pv_class
        if message is None and message_id is not None:
            message = f"{message_id}: {', '.join(self.params)}" if self.params else message_id
        super().__init__(message or "Value is not valid.")

    def getMessageId(self) -> str | None:
        return self.messageId
