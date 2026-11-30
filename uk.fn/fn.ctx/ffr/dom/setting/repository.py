"""ffr.dom.setting.repository — Repository port (ABC) cho Setting + UserPreference."""

from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.setting.setting import SettingDTO, UserPreferenceDTO


class SettingRepository(ABC):
    """Cổng truy xuất/lưu cấu hình hệ thống + preference của user."""

    @abstractmethod
    def list_settings(self, category: str | None = None) -> list[SettingDTO]: ...

    @abstractmethod
    def get_setting(self, category: str, key: str) -> SettingDTO | None: ...

    @abstractmethod
    def save_setting(self, setting: SettingDTO) -> None: ...

    @abstractmethod
    def list_preferences(self, user_id: str) -> list[UserPreferenceDTO]: ...

    @abstractmethod
    def get_preference(self, user_id: str, key: str) -> UserPreferenceDTO | None: ...

    @abstractmethod
    def save_preference(self, preference: UserPreferenceDTO) -> None: ...
