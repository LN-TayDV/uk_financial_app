"""nts.arc.web.app.WebAppPathRequestWrapper — path rewrite helpers (no servlet)."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(slots=True)
class WebAppPathRequestWrapper:
    """
    Java wraps HttpServletRequest and overrides getServletPath / getRequestURI.
    Python: lightweight holder + helpers for rewritten path.
    """

    original: Any
    servlet_path: str

    def getServletPath(self) -> str:
        return self.servlet_path

    def getRequestURI(self) -> str:
        context = ""
        if self.original is not None:
            context = (
                getattr(self.original, "context_path", None)
                or getattr(self.original, "getContextPath", lambda: "")()
                or ""
            )
        return f"{context}{self.servlet_path}"

    def getPathInfo(self) -> None:
        return None

    @staticmethod
    def rewrite(request: Any, servlet_path: str) -> WebAppPathRequestWrapper:
        return WebAppPathRequestWrapper(original=request, servlet_path=servlet_path)
