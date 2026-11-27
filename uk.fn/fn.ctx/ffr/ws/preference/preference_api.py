"""ffr.ws.preference.preference_api — Ninja routers for User Preferences (SET-003).

Bounded Context: User Profile Management (SET)
Endpoints:
  GET  /api/preferences        → all preferences for user
  PUT  /api/preferences/:key   → single preference toggle
"""

from __future__ import annotations

from typing import Any, Optional

from ninja import Router

from ffr.app.preference.application_service import (
    PreferenceApplicationService,
    PreferenceBatchUpdateRequest,
    PreferenceRequest,
    PreferenceUpdateRequest,
    PreferenceServiceImpl,
)
from ffr.infra.preference.repository import PreferenceRepository

router = Router(tags=["preference"])

# ---------------------------------------------------------------------------
# Wiring
# ---------------------------------------------------------------------------
_repository = PreferenceRepository()
_domain_service = PreferenceServiceImpl(repository=_repository)
_app_service = PreferenceApplicationService(
    domain_service=_domain_service, repository=_repository
)

DEFAULT_USER_ID = "demo"


def _json_body(request) -> dict[str, Any]:
    raw = request.body or b"{}"
    if not raw.strip():
        return {}
    import json

    data = json.loads(raw.decode("utf-8"))
    return data if isinstance(data, dict) else {}


@router.get("/preferences")
def get_preferences(request):
    """Lấy tất cả cài đặt thông báo của user hiện tại."""
    req = PreferenceRequest(user_id=DEFAULT_USER_ID)
    resp = _app_service.get_preferences(req)
    return {"data": resp.preferences.as_dict}


@router.put("/preferences/{key}")
def update_preference(request, key: str):
    """Cập nhật một cài đặt thông báo (toggle)."""
    body = _json_body(request)
    value = body.get("value")
    if value is None:
        return {"error": "value is required"}, 400
    req = PreferenceUpdateRequest(user_id=DEFAULT_USER_ID, key=key, value=bool(value))
    resp = _app_service.update_preference(req)
    return {"data": resp.preferences.as_dict}
