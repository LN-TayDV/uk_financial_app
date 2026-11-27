"""ffr.dom.preference.service — Domain service for User Preferences (SET-003).

Bounded Context: User Profile Management (SET)
Pattern: Domain Service (ABC) — pure business logic, injectable.
"""

from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Optional


@dataclass(frozen=True)
class NotificationPreferencesVO:
    email_enabled: bool
    sms_enabled: bool
    push_enabled: bool
    report_alert: bool
    period_lock_reminder: bool
    reconciliation_reminder: bool

    @property
    def as_dict(self) -> dict[str, bool]:
        return {
            "emailEnabled": self.email_enabled,
            "smsEnabled": self.sms_enabled,
            "pushEnabled": self.push_enabled,
            "reportAlert": self.report_alert,
            "periodLockReminder": self.period_lock_reminder,
            "reconciliationReminder": self.reconciliation_reminder,
        }


class PreferenceService(ABC):
    """Quản lý cài đặt thông báo của người dùng."""

    @abstractmethod
    def get_preferences(self, user_id: str) -> NotificationPreferencesVO:
        """Lấy cài đặt thông báo của user."""
        raise NotImplementedError

    @abstractmethod
    def update_preference(
        self, user_id: str, key: str, value: bool
    ) -> NotificationPreferencesVO:
        """Cập nhật một cài đặt thông báo (toggle)."""
        raise NotImplementedError

    @abstractmethod
    def update_preferences(
        self, user_id: str, changes: dict[str, bool]
    ) -> NotificationPreferencesVO:
        """Cập nhật nhiều cài đặt thông báo cùng lúc."""
        raise NotImplementedError
