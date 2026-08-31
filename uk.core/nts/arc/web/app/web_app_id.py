"""nts.arc.web.app.WebAppId."""
from __future__ import annotations

from enum import Enum


class WebAppId(str, Enum):
    """Java enum WebAppId — member ``in`` is a Python keyword, so use functional rebuild."""

    comjs = "comjs"
    com = "com"
    pr = "pr"
    at = "at"
    hr = "hr"
    cloud = "cloud"
    hc = "hc"
    lc = "lc"
    fn = "fn"


# Rebuild so Java constant `in` is a real member (WebAppId['in'] / getattr).
WebAppId = Enum(  # type: ignore[misc, assignment]
    "WebAppId",
    [
        "comjs",
        "com",
        "pr",
        "at",
        "hr",
        "cloud",
        "in",
        "hc",
        "lc",
        "fn",
    ],
)
