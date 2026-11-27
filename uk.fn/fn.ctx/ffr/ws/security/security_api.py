"""ffr.ws.security.security_api — Ninja routers for Security Settings (SET-004).

Bounded Context: Security Administration (SET)
Endpoints:
  GET  /api/security        → all security settings
  PUT  /api/security/:key   → single security setting
"""

from __future__ import annotations

from typing import Any, Optional

from ninja import Router

from ffr.app.security.application_service import (
    SecurityApplicationService,
    SecurityBatchUpdateRequest,
    SecurityRequest,
    SecurityServiceImpl,
    SecurityUpdateRequest,
)
from ffr.infra.security.repository import SecurityRepository

router = Router(tags=["security"])

# ---------------------------------------------------------------------------
# Wiring
# ---------------------------------------------------------------------------
_repository = SecurityRepository()
_domain_service = SecurityServiceImpl(repository=_repository)
_app_service = SecurityApplicationService(
    domain_service=_domain_service, repository=_repository
)


def _json_body(request) -> dict[str, Any]:
    raw = request.body or b"{}"
    if not raw.strip():
        return {}
    import json

    data = json.loads(raw.decode("utf-8"))
    return data if isinstance(data, dict) else {}


@router.get("/security")
def get_security_settings(request):
    """Lấy tất cả cài đặt bảo mật."""
    resp = _app_service.get_security_settings()
    return {"data": resp.settings.as_dict}


@router.put("/security/{key}")
def update_security_setting(request, key: str):
    """Cập nhật một cài đặt bảo mật."""
    body = _json_body(request)
    value = body.get("value")
    if value is None:
        return {"error": "value is required"}, 400
    req = SecurityUpdateRequest(key=key, value=value)
    resp = _app_service.update_security_setting(req)
    return {"data": resp.settings.as_dict}
