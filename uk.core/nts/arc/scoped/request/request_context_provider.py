"""nts.arc.scoped.request.RequestContextProvider."""
from __future__ import annotations

from contextvars import ContextVar

from nts.arc.scoped.arc_scoped_values import ArcScopedValues
from nts.arc.scoped.request.cdi.cdi_request_context import CdiRequestContext
from nts.arc.scoped.scoped_context import ScopedContext

_CDI_REQUEST: ContextVar[CdiRequestContext | None] = ContextVar(
    "arc_cdi_request_context", default=None
)


class RequestContextProvider:
    def __init__(self) -> None:
        raise TypeError("RequestContextProvider is a static utility")

    @staticmethod
    def get() -> ScopedContext:
        bound = ArcScopedValues.boundRequestOrNull()
        if bound is not None:
            return bound
        return RequestContextProvider._resolveRequestContext()

    @staticmethod
    def requestBeanOrNull() -> CdiRequestContext | None:
        return _CDI_REQUEST.get()

    @staticmethod
    def bindRequestBean(bean: CdiRequestContext | None) -> None:
        _CDI_REQUEST.set(bean)

    @staticmethod
    def _resolveRequestContext() -> ScopedContext:
        bean = RequestContextProvider.requestBeanOrNull()
        return bean if bean is not None else ScopedContext()
