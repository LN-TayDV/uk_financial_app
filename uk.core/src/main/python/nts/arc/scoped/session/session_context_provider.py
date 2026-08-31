"""nts.arc.scoped.session.SessionContextProvider."""
from __future__ import annotations

from contextvars import ContextVar

from nts.arc.scoped.arc_scoped_values import ArcScopedValues
from nts.arc.scoped.scoped_context import ScopedContext
from nts.arc.scoped.session.cdi.cdi_session_context import CdiSessionContext

_CDI_SESSION: ContextVar[CdiSessionContext | None] = ContextVar(
    "arc_cdi_session_context", default=None
)


class SessionContextProvider:
    def __init__(self) -> None:
        raise TypeError("SessionContextProvider is a static utility")

    @staticmethod
    def get() -> ScopedContext:
        bound = ArcScopedValues.boundSessionOrNull()
        if bound is not None:
            return bound
        return SessionContextProvider._resolveSessionContext()

    @staticmethod
    def sessionBeanOrNull() -> CdiSessionContext | None:
        return _CDI_SESSION.get()

    @staticmethod
    def bindSessionBean(bean: CdiSessionContext | None) -> None:
        _CDI_SESSION.set(bean)

    @staticmethod
    def _resolveSessionContext() -> ScopedContext:
        bean = SessionContextProvider.sessionBeanOrNull()
        return bean if bean is not None else ScopedContext()
