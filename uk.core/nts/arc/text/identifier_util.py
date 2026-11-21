"""nts.arc.text.IdentifierUtil — UUID helper."""
from __future__ import annotations

from uuid import uuid4


class IdentifierUtil:
    def __init__(self) -> None:
        raise TypeError("IdentifierUtil is a static utility")

    @staticmethod
    def randomUniqueId() -> str:
        return str(uuid4())

