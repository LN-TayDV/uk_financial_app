"""ffr.infra.preference.repository — Repository implementation for preferences.

Bounded Context: User Profile Management (SET)
Pattern: Repository implementation (concrete) — in-memory fixture.
Production: swap for Django ORM against preferences table.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Optional

from ffr.dom.preference.service import (
    NotificationPreferencesVO,
    PreferenceService,
)


@dataclass
class _PreferenceRow:
    user_id: str
    email_enabled: bool
    sms_enabled: bool
    push_enabled: bool
    report_alert: bool
    period_lock_reminder: bool
    reconciliation_reminder: bool


class PreferenceRepository:
    """In-memory repository for user preferences."""

    def __init__(self) -> None:
        self._prefs: dict[str, _PreferenceRow] = {}
        self._seed_defaults()

    def _seed_defaults(self) -> None:
        # Default preferences for demo user
        row = _PreferenceRow(
            user_id="demo",
            email_enabled=True,
            sms_enabled=False,
            push_enabled=True,
            report_alert=True,
            period_lock_reminder=True,
            reconciliation_reminder=True,
        )
        self._prefs["demo"] = row

    def get(self, user_id: str) -> Optional[_PreferenceRow]:
        return self._prefs.get(user_id)

    def update(self, user_id: str, key: str, value: bool) -> Optional[_PreferenceRow]:
        row = self._prefs.get(user_id)
        if row is None:
            return None
        # Update the field by name
        fields = {
            "emailEnabled": "email_enabled",
            "smsEnabled": "sms_enabled",
            "pushEnabled": "push_enabled",
            "reportAlert": "report_alert",
            "periodLockReminder": "period_lock_reminder",
            "reconciliationReminder": "reconciliation_reminder",
        }
        field_name = fields.get(key)
        if field_name is None:
            return None
        # Create updated row (dataclass is frozen, so recreate)
        updated = _PreferenceRow(
            user_id=row.user_id,
            email_enabled=getattr(row, "email_enabled") if field_name != "email_enabled" else value,
            sms_enabled=getattr(row, "sms_enabled") if field_name != "sms_enabled" else value,
            push_enabled=getattr(row, "push_enabled") if field_name != "push_enabled" else value,
            report_alert=getattr(row, "report_alert") if field_name != "report_alert" else value,
            period_lock_reminder=getattr(row, "period_lock_reminder") if field_name != "period_lock_reminder" else value,
            reconciliation_reminder=getattr(row, "reconciliation_reminder") if field_name != "reconciliation_reminder" else value,
        )
        self._prefs[user_id] = updated
        return updated

    def update_many(
        self, user_id: str, changes: dict[str, bool]
    ) -> Optional[_PreferenceRow]:
        row = self._prefs.get(user_id)
        if row is None:
            return None
        fields = {
            "emailEnabled": "email_enabled",
            "smsEnabled": "sms_enabled",
            "pushEnabled": "push_enabled",
            "reportAlert": "report_alert",
            "periodLockReminder": "period_lock_reminder",
            "reconciliationReminder": "reconciliation_reminder",
        }
        new_values = {
            "email_enabled": row.email_enabled,
            "sms_enabled": row.sms_enabled,
            "push_enabled": row.push_enabled,
            "report_alert": row.report_alert,
            "period_lock_reminder": row.period_lock_reminder,
            "reconciliation_reminder": row.reconciliation_reminder,
        }
        for key, value in changes.items():
            field_name = fields.get(key)
            if field_name:
                new_values[field_name] = value
        updated = _PreferenceRow(
            user_id=row.user_id,
            **new_values,
        )
        self._prefs[user_id] = updated
        return updated

    def to_vo(self, row: _PreferenceRow) -> NotificationPreferencesVO:
        return NotificationPreferencesVO(
            email_enabled=row.email_enabled,
            sms_enabled=row.sms_enabled,
            push_enabled=row.push_enabled,
            report_alert=row.report_alert,
            period_lock_reminder=row.period_lock_reminder,
            reconciliation_reminder=row.reconciliation_reminder,
        )
