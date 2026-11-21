"""nts.arc.scoped.request.ArcRequestContext."""
from __future__ import annotations

from typing import Any

from nts.arc.scoped.request.cdi.cdi_request_context import CdiRequestContext
from nts.arc.scoped.request.request_context_provider import RequestContextProvider
from nts.arc.scoped.scoped_context import ScopedContext


class ArcRequestContext:
    def __init__(self) -> None:
        raise TypeError("ArcRequestContext is a static utility")

    @staticmethod
    def get() -> ScopedContext:
        return RequestContextProvider.get()

    @staticmethod
    def put(key: str, value: Any) -> None:
        ArcRequestContext.get().put(key, value)

    @staticmethod
    def getValue(key: str) -> Any:
        return ArcRequestContext.get().get(key)

    # Java: get(String key) overload — use get_value to avoid clashing with get()
    @staticmethod
    def getKey(key: str) -> Any:  # noqa: N802
        return ArcRequestContext.getValue(key)

    @staticmethod
    def requestBeanOrNull() -> CdiRequestContext | None:
        return RequestContextProvider.requestBeanOrNull()

