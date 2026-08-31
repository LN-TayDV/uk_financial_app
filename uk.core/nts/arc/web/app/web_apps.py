"""nts.arc.web.app.WebApps — name ↔ WebAppId registry."""
from __future__ import annotations

from nts.arc.web.app.web_app_id import WebAppId

_NAMES: dict[WebAppId, str] = {
    WebAppId.comjs: "nts.uk.com.js.web",
    WebAppId.com: "nts.uk.com.web",
    WebAppId.pr: "nts.uk.pr.web",
    WebAppId.at: "nts.uk.at.web",
    WebAppId.hr: "nts.uk.hr.web",
    WebAppId.cloud: "nts.uk.cloud.web",
    WebAppId["in"]: "nts.uk.in.web",
    WebAppId.hc: "nts.uk.hc.web",
    WebAppId.lc: "nts.uk.lc.web",
    WebAppId.fn: "nts.uk.fn.web",
}

_BY_NAME: dict[str, WebAppId] = {v: k for k, v in _NAMES.items()}


class WebApps:
    def __init__(self) -> None:
        raise TypeError("WebApps is a static utility")

    @staticmethod
    def nameOf(app_id: WebAppId) -> str:
        return _NAMES[app_id]

    @staticmethod
    def fromName(web_app_name: str | None) -> WebAppId | None:
        if web_app_name is None or not str(web_app_name).strip():
            return None
        return _BY_NAME.get(str(web_app_name).strip())

    @staticmethod
    def fromId(app_id: str | None) -> WebAppId | None:
        if app_id is None or not str(app_id).strip():
            return None
        needle = str(app_id).strip().lower()
        for member in WebAppId:
            if member.name.lower() == needle:
                return member
        return None

    @staticmethod
    def require(app_id: str) -> WebAppId:
        found = WebApps.fromId(app_id)
        if found is None:
            raise ValueError(f"Unknown WebAppId: {app_id}")
        return found
