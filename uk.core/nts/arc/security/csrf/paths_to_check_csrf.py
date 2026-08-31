"""nts.arc.security.csrf.PathsToCheckCsrf."""
from __future__ import annotations

import re
from typing import Any, Protocol, runtime_checkable


@runtime_checkable
class PathsToCheckCsrf(Protocol):
    def patternsPathNoCheck(self) -> set[re.Pattern[str]]: ...

    def isCheckRequired(self, request: Any) -> bool: ...


class PathsToCheckCsrfBase:
    """Default Java interface methods for path matching."""

    def isCheckRequired(self, request: Any) -> bool:
        path = self.getPathToMatch(request)
        if path is None:
            return False
        path_to_check = path.lower()
        return all(not p.fullmatch(path_to_check) for p in self.patternsPathNoCheck())

    def getPathToMatch(self, request: Any) -> str | None:
        path_info = getattr(request, "path_info", None)
        if path_info is not None:
            return path_info
        get_path_info = getattr(request, "getPathInfo", None)
        if callable(get_path_info):
            return getPathInfo()
        return getattr(request, "path", None)

    def patternsPathNoCheck(self) -> set[re.Pattern[str]]:
        raise NotImplementedError

