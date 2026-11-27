"""ffr.app.security.application_service — Application service for security settings.

Bounded Context: Security Administration (SET)
Pattern: Application Service — orchestrates domain service + repository.
"""

from __future__ import annotations

from dataclasses import dataclass

from ffr.dom.security.service import SecurityService, SecuritySettingsVO
from ffr.infra.security.repository import SecurityRepository


@dataclass
class SecurityRequest:
    pass


@dataclass
class SecurityUpdateRequest:
    key: str
    value: object


@dataclass
class SecurityBatchUpdateRequest:
    changes: dict[str, object]


@dataclass
class SecurityResponse:
    settings: SecuritySettingsVO


class SecurityApplicationService:
    """Orchestrates SecurityService + SecurityRepository."""

    def __init__(self, domain_service: SecurityService, repository: SecurityRepository):
        self._domain = domain_service
        self._repo = repository

    def get_security_settings(self) -> SecurityResponse:
        vo = self._domain.get_security_settings()
        return SecurityResponse(settings=vo)

    def update_security_setting(self, request: SecurityUpdateRequest) -> SecurityResponse:
        vo = self._domain.update_security_setting(request.key, request.value)
        return SecurityResponse(settings=vo)

    def update_security_settings_batch(
        self, request: SecurityBatchUpdateRequest
    ) -> SecurityResponse:
        vo = self._domain.update_security_settings(request.changes)
        return SecurityResponse(settings=vo)


class SecurityServiceImpl(SecurityService):
    """Concrete SecurityService backed by SecurityRepository."""

    def __init__(self, repository: SecurityRepository):
        self._repo = repository

    def get_security_settings(self) -> SecuritySettingsVO:
        return self._repo.to_vo(self._repo.get())

    def update_security_setting(self, key: str, value: object) -> SecuritySettingsVO:
        updated = self._repo.update(key, value)
        if updated is None:
            raise ValueError(f"Security setting not found: {key}")
        return self._repo.to_vo(updated)

    def update_security_settings(self, changes: dict[str, object]) -> SecuritySettingsVO:
        return self._repo.to_vo(self._repo.update_many(changes))
