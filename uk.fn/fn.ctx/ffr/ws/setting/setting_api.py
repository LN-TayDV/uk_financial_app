"""ffr.ws.setting — Ninja API endpoints cho Setting / Preference (SET-001).

Thin facade over SettingApplicationService. No business logic here.
"""

from __future__ import annotations

from typing import Any, Optional

from ninja import Router

from ffr.app.setting.application_service import SettingApplicationService
from ffr.infra.setting.in_memory_setting_repository import InMemorySettingRepository

router = Router(tags=["setting"])

_service = SettingApplicationService(InMemorySettingRepository())

_DEV_USER = "_dev_user"


def _to_dict_list(items: list[Any]) -> list[dict[str, Any]]:
    return [it.to_dict() if hasattr(it, "to_dict") else it for it in items]


@router.get("/settings")
def list_settings(request, category: Optional[str] = None) -> list[dict[str, Any]]:
    """GET /api/settings?category= → danh sách SettingDTO."""
    settings = _service.load_settings(category=category)
    return _to_dict_list(settings)


@router.get("/preferences")
def list_preferences(request) -> list[dict[str, Any]]:
    """GET /api/preferences → danh sách UserPreferenceDTO của user hiện tại."""
    prefs = _service.load_preferences(user_id=_DEV_USER)
    return _to_dict_list(prefs)


@router.put("/settings/{category}/{key}")
def update_setting(request, category: str, key: str, payload: dict[str, Any]) -> dict[str, Any]:
    """PUT /api/settings/{category}/{key} → cập nhật system setting."""
    value = payload.get("value")
    updated = _service.update_setting(category=category, key=key, value=value)
    return updated.to_dict()


@router.put("/preferences/{key}")
def update_preference(request, key: str, payload: dict[str, Any]) -> dict[str, Any]:
    """PUT /api/preferences/{key} → cập nhật user preference."""
    value = payload.get("value")
    updated = _service.update_preference(user_id=_DEV_USER, key=key, value=value)
    return updated.to_dict()
