"""ffr.dom.security.service — Domain service for Security Settings (SET-004).

Bounded Context: Security Administration (SET)
Pattern: Domain Service (ABC) — pure business logic, injectable.
"""

from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass


@dataclass(frozen=True)
class SecuritySettingsVO:
    two_factor_enabled: bool
    activity_logging: bool
    session_timeout_minutes: int
    password_expiry_days: int
    ip_whitelist: str

    @property
    def as_dict(self) -> dict[str, object]:
        return {
            "twoFactorEnabled": self.two_factor_enabled,
            "activityLogging": self.activity_logging,
            "sessionTimeout": self.session_timeout_minutes,
            "passwordExpiry": self.password_expiry_days,
            "ipWhitelist": self.ip_whitelist,
        }


class SecurityService(ABC):
    """Quản lý cài đặt bảo mật hệ thống."""

    @abstractmethod
    def get_security_settings(self) -> SecuritySettingsVO:
        """Lấy cài đặt bảo mật hiện tại."""
        raise NotImplementedError

    @abstractmethod
    def update_security_setting(self, key: str, value: object) -> SecuritySettingsVO:
        """Cập nhật một cài đặt bảo mật."""
        raise NotImplementedError

    @abstractmethod
    def update_security_settings(self, changes: dict[str, object]) -> SecuritySettingsVO:
        """Cập nhật nhiều cài đặt bảo mật cùng lúc."""
        raise NotImplementedError
