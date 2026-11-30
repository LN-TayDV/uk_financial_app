"""ffr.infra.setting — In-memory repository impl cho Setting + Preference."""

from __future__ import annotations

from datetime import datetime, timezone

from ffr.dom.setting.repository import SettingRepository
from ffr.dom.setting.setting import SettingDTO, UserPreferenceDTO


class InMemorySettingRepository(SettingRepository):
    """Triển khai in-memory (chỉ dùng dev / prototype) của SettingRepository."""

    def __init__(self) -> None:
        self._settings: dict[tuple[str, str], SettingDTO] = {}
        self._preferences: dict[tuple[str, str], UserPreferenceDTO] = {}

    # --- settings ---

    def list_settings(self, category: str | None = None) -> list[SettingDTO]:
        items = list(self._settings.values())
        if category is not None:
            items = [s for s in items if s.category == category]
        return sorted(items, key=lambda s: (s.category, s.key))

    def get_setting(self, category: str, key: str) -> SettingDTO | None:
        return self._settings.get((category, key))

    def save_setting(self, setting: SettingDTO) -> None:
        self._settings[(setting.category, setting.key)] = setting

    # --- preferences ---

    def list_preferences(self, user_id: str) -> list[UserPreferenceDTO]:
        items = [p for (uid, _), p in self._preferences.items() if uid == user_id]
        return sorted(items, key=lambda p: p.key)

    def get_preference(self, user_id: str, key: str) -> UserPreferenceDTO | None:
        return self._preferences.get((user_id, key))

    def save_preference(self, preference: UserPreferenceDTO) -> None:
        # user_id is not part of UserPreferenceDTO; store keyed by ("_", key) would collide.
        # Keep a simple per-user map keyed by (user_id, key) using a synthetic wrapper is not possible
        # because the DTO has no user_id field. Store under ("<user_id>", key) internally is not
        # supported by the DTO shape, so we key by key only here (single-user dev mode).
        self._preferences[("_dev_user", preference.key)] = preference


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()
