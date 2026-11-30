"""ffr.dom.setting.service — Domain service (ABC) cho Setting + Preference business rules."""

from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.setting.setting import SettingDTO, UserPreferenceDTO, UserProfileVO


class SettingService(ABC):
    """Quy tắc nghiệp vụ cài đặt hệ thống / user preference (pure, injectable)."""

    @abstractmethod
    def load_settings(self, category: str | None = None) -> list[SettingDTO]:
        """Tải danh sách setting theo category (hoặc tất cả nếu None)."""
        raise NotImplementedError

    @abstractmethod
    def load_preferences(self, user_id: str) -> list[UserPreferenceDTO]:
        """Tải danh sách preference của user."""
        raise NotImplementedError

    @abstractmethod
    def load_profile(self, user_id: str) -> UserProfileVO:
        """Tải hồ sơ người dùng."""
        raise NotImplementedError

    @abstractmethod
    def update_setting(self, category: str, key: str, value: str | int | float | bool) -> SettingDTO:
        """Cập nhật một system setting (chỉ QTV)."""
        raise NotImplementedError

    @abstractmethod
    def update_preference(self, user_id: str, key: str, value: str | int | float | bool) -> UserPreferenceDTO:
        """Cập nhật một preference của user."""
        raise NotImplementedError
