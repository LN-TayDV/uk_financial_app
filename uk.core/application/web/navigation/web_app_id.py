"""application.web.navigation.WebAppId — legacy navigation enum."""
from __future__ import annotations

from enum import Enum

from nts.arc.web.app.web_app_id import WebAppId as ArcWebAppId
from nts.arc.web.app.web_apps import WebApps

_ARC_BY_MEMBER: dict[str, ArcWebAppId | None] = {
    "COM": ArcWebAppId.com,
    "PR": ArcWebAppId.pr,
    "IN": ArcWebAppId["in"],
    "AT": ArcWebAppId.at,
    "MOBI": None,
    "HR": ArcWebAppId.hr,
    "LC": ArcWebAppId.lc,
    "CLOUD": ArcWebAppId.cloud,
    "HC": ArcWebAppId.hc,
    "FN": ArcWebAppId.fn,
}

_CONTEXT_ALIAS: dict[str, str] = {
    "COM": "com",
    "PR": "pr",
    "IN": "in",
    "AT": "at",
    "MOBI": "mobile",
    "HR": "hr",
    "LC": "lc",
    "CLOUD": "cloud",
    "HC": "HC",
    "FN": "FN",
}


class WebAppId(Enum):
    COM = "COM"
    PR = "PR"
    IN = "IN"
    AT = "AT"
    MOBI = "MOBI"
    HR = "HR"
    LC = "LC"
    CLOUD = "CLOUD"
    HC = "HC"
    FN = "FN"

    @property
    def contextAlias(self) -> str:
        return _CONTEXT_ALIAS[self.name]

    def getContextName(self) -> str:  # noqa: N802
        arc = _ARC_BY_MEMBER[self.name]
        if arc is not None:
            return WebApps.nameOf(arc)
        if self is WebAppId.MOBI:
            return "nts.uk.mobile.web"
        return ""


    @staticmethod
    def getWebAppId(context_name: str) -> "WebAppId":  # noqa: N802
        arc = WebApps.fromName(context_name)
        if arc is not None:
            return WebAppId._fromArc(arc)
        if context_name == "nts.uk.mobile.web":
            return WebAppId.MOBI
        raise RuntimeError(f"unknown: {context_name}")


    @staticmethod
    def _fromArc(arc: ArcWebAppId) -> "WebAppId":
        mapping = {
            ArcWebAppId.com: WebAppId.COM,
            ArcWebAppId.pr: WebAppId.PR,
            ArcWebAppId["in"]: WebAppId.IN,
            ArcWebAppId.at: WebAppId.AT,
            ArcWebAppId.hr: WebAppId.HR,
            ArcWebAppId.lc: WebAppId.LC,
            ArcWebAppId.cloud: WebAppId.CLOUD,
            ArcWebAppId.hc: WebAppId.HC,
            ArcWebAppId.fn: WebAppId.FN,
        }
        if arc is ArcWebAppId.comjs:
            raise RuntimeError("comjs not mapped in navigation WebAppId")
        return mapping[arc]
