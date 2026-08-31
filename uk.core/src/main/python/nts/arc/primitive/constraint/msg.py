"""nts.arc.primitive.constraint.Msg."""
from __future__ import annotations


class Msg:
    def __init__(self, message_id: str) -> None:
        self.messageId = message_id

    def getMessageId(self) -> str:
        return self.messageId
