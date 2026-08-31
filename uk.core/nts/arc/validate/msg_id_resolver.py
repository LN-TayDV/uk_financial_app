"""nts.arc.validate.MsgIdResolver."""
from __future__ import annotations

from typing import Optional


class MsgIdResolver:
    def __init__(self) -> None:
        raise TypeError("MsgIdResolver is a utility holder")

    @staticmethod
    def resolve(pv_class: type | None) -> Optional[str]:
        if pv_class is None:
            return None
        msg = getattr(pv_class, "MSG_ID", None) or getattr(pv_class, "messageId", None)
        if msg is None:
            return None
        text = str(msg).strip()
        return text or None

    @staticmethod
    def resolveOrDefault(pv_class: type | None, default_id: str) -> str:
        return MsgIdResolver.resolve(pv_class) or default_id
