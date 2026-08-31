"""nts.arc.scoped.ArcScopedValues — contextvars stand-in for Java ScopedValue."""
from __future__ import annotations

from contextvars import ContextVar, Token
from dataclasses import dataclass
from typing import Any, Callable, TypeVar

from nts.arc.context.app_context import UserContext
from nts.arc.scoped.scoped_context import ScopedContext

T = TypeVar("T")

_REQUEST: ContextVar[ScopedContext | None] = ContextVar("arc_scoped_request", default=None)
_SESSION: ContextVar[ScopedContext | None] = ContextVar("arc_scoped_session", default=None)
_USER: ContextVar[UserContext | None] = ContextVar("arc_scoped_user", default=None)
_WEB_APP: ContextVar[Any] = ContextVar("arc_scoped_web_app", default=None)
_WEB_APP_BOUND: ContextVar[bool] = ContextVar("arc_scoped_web_app_bound", default=False)

_EMPTY = ScopedContext()


def _resetAll(pairs: list[tuple[ContextVar[Any], Token]]) -> None:
    for var, tok in reversed(pairs):
        var.reset(tok)


class ArcScopedValues:
    def __init__(self) -> None:
        raise TypeError("ArcScopedValues is a static utility")

    @staticmethod
    def userOrGuest() -> UserContext:
        bound = _USER.get()
        return bound if bound is not None else UserContext.guest()

    @staticmethod
    def webAppOrEmpty() -> Any:
        if not _WEB_APP_BOUND.get():
            return None
        return _WEB_APP.get()

    @staticmethod
    def runWithUser(user: UserContext | None, action: Callable[[], None]) -> None:
        ArcScopedValues.callWithUser(user, action)

    @staticmethod
    def callWithUser(user: UserContext | None, action: Callable[[], T]) -> T:
        token = _USER.set(user if user is not None else UserContext.guest())
        try:
            return action()
        finally:
            _USER.reset(token)

    @staticmethod
    def runWithWebApp(web_app: Any, action: Callable[[], None]) -> None:
        ArcScopedValues.callWithWebApp(web_app, action)

    @staticmethod
    def callWithWebApp(web_app: Any, action: Callable[[], T]) -> T:
        pairs = [
            (_WEB_APP, _WEB_APP.set(web_app)),
            (_WEB_APP_BOUND, _WEB_APP_BOUND.set(True)),
        ]
        try:
            return action()
        finally:
            _resetAll(pairs)

    @staticmethod
    def runWith(
        request: ScopedContext | None,
        session: ScopedContext | None,
        user: UserContext | None | Callable[[], None] = None,
        web_app: Any = None,
        action: Callable[[], None] | None = None,
    ) -> None:
        # Overload: runWith(request, session, action)
        if callable(user) and action is None and web_app is None:
            action = user  # type: ignore[assignment]
            user = ArcScopedValues.userOrGuest()
            web_app = ArcScopedValues.webAppOrEmpty()
        if action is None:
            raise TypeError("action is required")
        ArcScopedValues.callWith(request, session, user, web_app, action)  # type: ignore[arg-type]

    @staticmethod
    def callWith(
        request: ScopedContext | None,
        session: ScopedContext | None,
        user: UserContext | None | Callable[[], T],
        web_app: Any = None,
        action: Callable[[], T] | None = None,
    ) -> T:
        # Overload: callWith(request, session, action)
        if callable(user) and action is None and (web_app is None or callable(web_app)):
            if callable(web_app):
                # shouldn't happen
                pass
            action = user  # type: ignore[assignment]
            user = ArcScopedValues.userOrGuest()
            web_app = ArcScopedValues.webAppOrEmpty()
        if action is None:
            raise TypeError("action is required")
        pairs = [
            (_REQUEST, _REQUEST.set(request if request is not None else _EMPTY)),
            (_SESSION, _SESSION.set(session if session is not None else _EMPTY)),
            (_USER, _USER.set(user if isinstance(user, UserContext) else UserContext.guest())),
            (_WEB_APP, _WEB_APP.set(web_app)),
            (_WEB_APP_BOUND, _WEB_APP_BOUND.set(True)),
        ]
        try:
            return action()
        finally:
            _resetAll(pairs)

    # Java name aliases for user-only overloads
    @staticmethod
    def boundRequestOrNull() -> ScopedContext | None:
        return _REQUEST.get()

    @staticmethod
    def boundSessionOrNull() -> ScopedContext | None:
        return _SESSION.get()

    @staticmethod
    def captureCurrent() -> ContextCapture:
        return ContextCapture(
            request=ArcScopedValues.boundRequestOrNull(),
            session=ArcScopedValues.boundSessionOrNull(),
            user=ArcScopedValues.userOrGuest(),
            web_app=ArcScopedValues.webAppOrEmpty(),
        )

@dataclass(slots=True)
class ContextCapture:
    request: ScopedContext | None
    session: ScopedContext | None
    user: UserContext
    web_app: Any

    def run(self, action: Callable[[], None]) -> None:
        ArcScopedValues.runWith(self.request, self.session, self.user, self.web_app, action)

    def call(self, action: Callable[[], T]) -> T:
        return ArcScopedValues.callWith(
            self.request, self.session, self.user, self.web_app, action
        )


ArcScopedValues.ContextCapture = ContextCapture  # type: ignore[attr-defined]
