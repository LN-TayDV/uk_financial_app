"""nts.arc.web.app.WebAppViewPathResolver."""
from __future__ import annotations

from nts.arc.web.app.web_app_id import WebAppId


class WebAppViewPathResolver:
    FN_SCREEN_DIST_PREFIX = "/common/screen-runtime/dist"

    def resolve(self, app_id: WebAppId, remainder: str | None) -> str:
        path = self._normalizeRemainder(remainder)
        if app_id in (WebAppId.fn, WebAppId.at, WebAppId.com):
            return self._resolveFnViewPath(path)
        return self._resolveLegacyViewPath(path)

    @staticmethod
    def _resolveFnViewPath(path: str) -> str:
        if not path:
            return "/view/index.html"
        return WebAppViewPathResolver._appendFnPage(
            WebAppViewPathResolver.FN_SCREEN_DIST_PREFIX + path
        )

    @staticmethod
    def _resolveLegacyViewPath(path: str) -> str:
        if not path:
            return "/view/index.html"
        legacy = path if path.startswith("/view/") else f"/view{path}"
        return WebAppViewPathResolver._appendLegacyPage(legacy)

    @staticmethod
    def _appendFnPage(path: str) -> str:
        if path.endswith("/"):
            return f"{path}index.html"
        if WebAppViewPathResolver._needsPageSuffix(path):
            return f"{path}/index.html"
        return path

    @staticmethod
    def _appendLegacyPage(path: str) -> str:
        if path.endswith("/"):
            return f"{path}index.html"
        if WebAppViewPathResolver._needsPageSuffix(path):
            return f"{path}.html"
        return path

    @staticmethod
    def _normalizeRemainder(remainder: str | None) -> str:
        if remainder is None or remainder == "" or remainder == "/":
            return ""
        return remainder if remainder.startswith("/") else f"/{remainder}"

    @staticmethod
    def _needsPageSuffix(path: str) -> bool:
        # Java hasFileExtension() returns true when last segment has NO '.'
        last_segment = path[path.rfind("/") + 1 :]
        return "." not in last_segment
