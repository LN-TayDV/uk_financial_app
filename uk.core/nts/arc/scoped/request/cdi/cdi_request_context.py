"""nts.arc.scoped.request.cdi.CdiRequestContext — request-scoped bag (Django-friendly)."""
from __future__ import annotations

from typing import Any, Optional

from nts.arc.scoped.scoped_context import ScopedContext


class CdiRequestContext(ScopedContext):
    """
    Java @RequestScope @Component CdiRequestContext.
    Python host: process/thread request bag (same API as ScopedContext).
    """

    serialVersionUID = 1

    _current: Optional["CdiRequestContext"] = None

    def __init__(self, items: dict[str, Any] | None = None) -> None:
        super().__init__(items)

    @classmethod
    def current(cls) -> "CdiRequestContext":
        if cls._current is None:
            cls._current = CdiRequestContext()
        return cls._current

    @classmethod
    def bind(cls, ctx: "CdiRequestContext") -> None:
        cls._current = ctx

    @classmethod
    def clear(cls) -> None:
        cls._current = None

    @classmethod
    def fromRequest(cls, request: Any) -> "CdiRequestContext":
        """Attach/reuse a bag on a Django/Ninja request object."""
        existing = getattr(request, "_cdi_request_context", None)
        if isinstance(existing, CdiRequestContext):
            cls.bind(existing)
            return existing
        ctx = CdiRequestContext()
        try:
            setattr(request, "_cdi_request_context", ctx)
        except Exception:
            pass
        cls.bind(ctx)
        return ctx
