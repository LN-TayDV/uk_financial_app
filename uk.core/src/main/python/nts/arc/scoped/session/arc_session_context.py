"""nts.arc.scoped.session.ArcSessionContext."""
from __future__ import annotations

from typing import Any

from nts.arc.scoped.scoped_context import ScopedContext
from nts.arc.scoped.session.cdi.cdi_session_context import CdiSessionContext
from nts.arc.scoped.session.session_context_provider import SessionContextProvider


class ArcSessionContext:
    def __init__(self) -> None:
        raise TypeError("ArcSessionContext is a static utility")

    @staticmethod
    def get() -> ScopedContext:
        return SessionContextProvider.get()

    @staticmethod
    def put(key: str, value: Any) -> None:
        ArcSessionContext.get().put(key, value)

    @staticmethod
    def getValue(key: str) -> Any:
        return ArcSessionContext.get().get(key)

    @staticmethod
    def getKey(key: str) -> Any:  # noqa: N802
        return ArcSessionContext.getValue(key)

    @staticmethod
    def sessionBeanOrNull() -> CdiSessionContext | None:
        return SessionContextProvider.sessionBeanOrNull()

