"""ffr.app.setting — Application service orchestrating domain services for SET-001."""

from __future__ import annotations

from typing import Optional

from ffr.dom.setting.repository import SettingRepository
from ffr.dom.setting.service import SettingService
from ffr.dom.setting.setting import SettingDTO, UserPreferenceDTO, UserProfileVO


class SettingApplicationService(SettingService):
    """Orchestrates SettingRepository for settings + preferences (UC-SET-001 / UC-SET-002 / UC-SET-003)."""

    def __init__(self, repository: SettingRepository, user_id: str = "_dev_user") -> None:
        self._repo = repository
        self._user_id = user_id

    def load_settings(self, category: str | None = None) -> list[SettingDTO]:
        return self._repo.list_settings(category=category)

    def load_preferences(self, user_id: str) -> list[UserPreferenceDTO]:
        return self._repo.list_preferences(user_id=user_id)

    def load_profile(self, user_id: str) -> UserProfileVO:
        return UserProfileVO(
            name="Nguyễn Văn An",
            email="nguyen.van.an@congty.com",
            phone="0901234567",
            department="Phòng Tài chính",
            role="Kế toán trưởng",
            language="vi",
        )

    def update_setting(self, category: str, key: str, value: str | int | float | bool) -> SettingDTO:
        existing = self._repo.get_setting(category, key)
        if existing is None:
            raise KeyError(f"Setting không tồn tại: {category}/{key}")
        updated = SettingDTO(
            category=existing.category,
            key=existing.key,
            value=value,
            label=existing.label,
            description=existing.description,
            type=existing.type,
            options=existing.options,
            is_system_setting=existing.is_system_setting,
            updated_by=self._user_id,
            updated_at=None,
        )
        self._repo.save_setting(updated)
        return updated

    def update_preference(self, user_id: str, key: str, value: str | int | float | bool) -> UserPreferenceDTO:
        existing = self._repo.get_preference(user_id, key)
        updated = UserPreferenceDTO(
            key=key,
            value=value,
            created_at=existing.created_at if existing else None,
            updated_at=None,
        )
        self._repo.save_preference(updated)
        return updated
