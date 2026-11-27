"""ffr.infra.security.repository — Repository implementation for security settings.

Bounded Context: Security Administration (SET)
Pattern: Repository implementation (concrete) — in-memory fixture.
Production: swap for Django ORM against security_settings table.
"""

from __future__ import annotations

from dataclasses import dataclass

from ffr.dom.security.service import SecuritySettingsVO


@dataclass
class _SecurityRow:
    two_factor_enabled: bool
    activity_logging: bool
    session_timeout_minutes: int
    password_expiry_days: int
    ip_whitelist: str


class SecurityRepository:
    """In-memory repository for security settings."""

    def __init__(self) -> None:
        self._row = _SecurityRow(
            two_factor_enabled=False,
            activity_logging=True,
            session_timeout_minutes=3600,
            password_expiry_days=90,
            ip_whitelist="",
        )

    def get(self) -> _SecurityRow:
        return self._row

    def update(self, key: str, value: object) -> Optional[_SecurityRow]:
        from typing import Optional

        fields = {
            "twoFactorEnabled": "two_factor_enabled",
            "activityLogging": "activity_logging",
            "sessionTimeout": "session_timeout_minutes",
            "passwordExpiry": "password_expiry_days",
            "ipWhitelist": "ip_whitelist",
        }
        field_name = fields.get(key)
        if field_name is None:
            return None
        new_values = {
            "two_factor_enabled": self._row.two_factor_enabled,
            "activity_logging": self._row.activity_logging,
            "session_timeout_minutes": self._row.session_timeout_minutes,
            "password_expiry_days": self._row.password_expiry_days,
            "ip_whitelist": self._row.ip_whitelist,
        }
        new_values[field_name] = value
        updated = _SecurityRow(**new_values)
        self._row = updated
        return updated

    def update_many(self, changes: dict[str, object]) -> _SecurityRow:
        fields = {
            "twoFactorEnabled": "two_factor_enabled",
            "activityLogging": "activity_logging",
            "sessionTimeout": "session_timeout_minutes",
            "passwordExpiry": "password_expiry_days",
            "ipWhitelist": "ip_whitelist",
        }
        new_values = {
            "two_factor_enabled": self._row.two_factor_enabled,
            "activity_logging": self._row.activity_logging,
            "session_timeout_minutes": self._row.session_timeout_minutes,
            "password_expiry_days": self._row.password_expiry_days,
            "ip_whitelist": self._row.ip_whitelist,
        }
        for key, value in changes.items():
            field_name = fields.get(key)
            if field_name:
                new_values[field_name] = value
        updated = _SecurityRow(**new_values)
        self._row = updated
        return updated

    def to_vo(self, row: _SecurityRow) -> SecuritySettingsVO:
        return SecuritySettingsVO(
            two_factor_enabled=row.two_factor_enabled,
            activity_logging=row.activity_logging,
            session_timeout_minutes=row.session_timeout_minutes,
            password_expiry_days=row.password_expiry_days,
            ip_whitelist=row.ip_whitelist,
        )
