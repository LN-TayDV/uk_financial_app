"""nts.arc.web.app.WebAppContext."""
from __future__ import annotations

from typing import Callable, TypeVar

from nts.arc.scoped.arc_scoped_values import ArcScopedValues
from nts.arc.web.app.resolved_web_app_request import ResolvedWebAppRequest
from nts.arc.web.app.web_app_id import WebAppId

T = TypeVar("T")


class WebAppContext:
    def __init__(self) -> None:
        raise TypeError("WebAppContext is a static utility")

    @staticmethod
    def runWith(request: ResolvedWebAppRequest | None, action: Callable[[], None]) -> None:
        ArcScopedValues.runWithWebApp(request, action)

    @staticmethod
    def callWith(request: ResolvedWebAppRequest | None, action: Callable[[], T]) -> T:
        return ArcScopedValues.callWithWebApp(request, action)

    @staticmethod
    def current() -> ResolvedWebAppRequest | None:
        value = ArcScopedValues.webAppOrEmpty()
        return value if isinstance(value, ResolvedWebAppRequest) else None

    @staticmethod
    def currentAppId() -> WebAppId | None:
        cur = WebAppContext.current()
        return cur.app_id if cur is not None else None

    @staticmethod
    def currentWebAppName() -> str | None:
        cur = WebAppContext.current()
        return cur.web_app_name if cur is not None else None

