"""nts.arc.diagnose.performance.responsetime.aggregate.LoggerContext — Java record port."""
from __future__ import annotations


class LoggerContext:
    """Context written into response-time aggregate log lines (Java record)."""

    def __init__(self, localIpAddress: str, webAppName: str) -> None:
        self._localIpAddress = localIpAddress or ""
        self._webAppName = (webAppName or "").replace("/", "")

    def localIpAddress(self) -> str:
        return self._localIpAddress

    def webAppName(self) -> str:
        return self._webAppName

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, LoggerContext):
            return NotImplemented
        return (
            self._localIpAddress == other._localIpAddress
            and self._webAppName == other._webAppName
        )

    def __hash__(self) -> int:
        return hash((self._localIpAddress, self._webAppName))

    def __repr__(self) -> str:
        return f"LoggerContext(localIpAddress={self._localIpAddress!r}, webAppName={self._webAppName!r})"
