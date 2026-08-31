"""nts.arc.scoped.session.cdi.CdiSessionContext — session-scoped bag (Django-friendly)."""
from __future__ import annotations

from typing import Any, Optional

from nts.arc.scoped.scoped_context import ScopedContext


class CdiSessionContext(ScopedContext):
    """
    Java @SessionScope @Component CdiSessionContext.
    Python host: session-backed bag (same API as ScopedContext).
    """

    serialVersionUID = 1
    SESSION_KEY = "nts.arc.cdi.session.context"

    _current: Optional["CdiSessionContext"] = None

    def __init__(self, items: dict[str, Any] | None = None) -> None:
        super().__init__(items)

    @classmethod
    def current(cls) -> "CdiSessionContext":
        if cls._current is None:
            cls._current = CdiSessionContext()
        return cls._current

    @classmethod
    def bind(cls, ctx: "CdiSessionContext") -> None:
        cls._current = ctx

    @classmethod
    def clear(cls) -> None:
        cls._current = None

    @classmethod
    def fromSession(cls, session: Any) -> "CdiSessionContext":
        """Load/store items via a Django session mapping."""
        raw = None
        try:
            raw = session.get(cls.SESSION_KEY) if hasattr(session, "get") else None
        except Exception:
            raw = None
        ctx = CdiSessionContext(dict(raw) if isinstance(raw, dict) else None)
        cls.bind(ctx)
        return ctx

    def persistTo(self, session: Any) -> None:
        if session is None:
            return
        try:
            session[self.SESSION_KEY] = dict(self.items)
        except Exception:
            pass
