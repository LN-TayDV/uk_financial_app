"""ffr.app.preference.application_service — Application service for preferences.

Bounded Context: User Profile Management (SET)
Pattern: Application Service — orchestrates domain service + repository.
"""

from __future__ import annotations

from dataclasses import dataclass

from ffr.dom.preference.service import (
    NotificationPreferencesVO,
    PreferenceService,
)
from ffr.infra.preference.repository import PreferenceRepository


@dataclass
class PreferenceRequest:
    user_id: str


@dataclass
class PreferenceUpdateRequest:
    user_id: str
    key: str
    value: bool


@dataclass
class PreferenceBatchUpdateRequest:
    user_id: str
    changes: dict[str, bool]


@dataclass
class PreferenceResponse:
    preferences: NotificationPreferencesVO


class PreferenceApplicationService:
    """Orchestrates PreferenceService + PreferenceRepository."""

    def __init__(self, domain_service: PreferenceService, repository: PreferenceRepository):
        self._domain = domain_service
        self._repo = repository

    def get_preferences(self, request: PreferenceRequest) -> PreferenceResponse:
        vo = self._domain.get_preferences(request.user_id)
        return PreferenceResponse(preferences=vo)

    def update_preference(self, request: PreferenceUpdateRequest) -> PreferenceResponse:
        vo = self._domain.update_preference(
            request.user_id, request.key, request.value
        )
        return PreferenceResponse(preferences=vo)

    def update_preferences_batch(
        self, request: PreferenceBatchUpdateRequest
    ) -> PreferenceResponse:
        vo = self._domain.update_preferences(
            request.user_id, request.changes
        )
        return PreferenceResponse(preferences=vo)


class PreferenceServiceImpl(PreferenceService):
    """Concrete PreferenceService backed by PreferenceRepository."""

    def __init__(self, repository: PreferenceRepository):
        self._repo = repository

    def get_preferences(self, user_id: str) -> NotificationPreferencesVO:
        row = self._repo.get(user_id)
        if row is None:
            # Return defaults
            return NotificationPreferencesVO(
                email_enabled=True,
                sms_enabled=False,
                push_enabled=True,
                report_alert=True,
                period_lock_reminder=True,
                reconciliation_reminder=True,
            )
        return self._repo.to_vo(row)

    def update_preference(
        self, user_id: str, key: str, value: bool
    ) -> NotificationPreferencesVO:
        updated = self._repo.update(user_id, key, value)
        if updated is None:
            raise ValueError(f"Preference not found for user {user_id}, key {key}")
        return self._repo.to_vo(updated)

    def update_preferences(
        self, user_id: str, changes: dict[str, bool]
    ) -> NotificationPreferencesVO:
        updated = self._repo.update_many(user_id, changes)
        if updated is None:
            raise ValueError(f"Preference not found for user {user_id}")
        return self._repo.to_vo(updated)
