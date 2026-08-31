"""nts.arc.diagnose.observability.ArcRequestMdcSupport — MDC dict helper."""
from __future__ import annotations

from contextvars import ContextVar
from typing import Any
from uuid import uuid4

from nts.arc.diagnose.observability.arc_mdc_keys import ArcMdcKeys

_mdc: ContextVar[dict[str, str] | None] = ContextVar("arc_mdc", default=None)


class ArcRequestMdcSupport:
    @staticmethod
    def current() -> dict[str, str]:
        mdc = _mdc.get()
        if mdc is None:
            mdc = {}
            _mdc.set(mdc)
        return mdc

    @staticmethod
    def putFromRequest(request: Any) -> dict[str, str]:
        mdc = ArcRequestMdcSupport.current()
        mdc[ArcMdcKeys.REQUEST_ID] = getattr(request, "META", {}).get(
            "HTTP_X_REQUEST_ID", str(uuid4())
        ) if hasattr(request, "META") else str(uuid4())
        headers = getattr(request, "headers", {}) or {}
        mdc[ArcMdcKeys.WEB_APP_ID] = str(
            headers.get("X-WebAppId") or headers.get("x-webappid") or ""
        )
        mdc[ArcMdcKeys.COMPANY_ID] = str(
            headers.get("X-CompanyId") or headers.get("x-companyid") or ""
        )
        mdc[ArcMdcKeys.PROGRAM_ID] = str(
            headers.get("X-ProgramId") or headers.get("x-programid") or ""
        )
        return mdc

    @staticmethod
    def clear() -> None:
        _mdc.set(None)
