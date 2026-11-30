"""ffr.dom.setting — Domain entities / VOs for User & System Settings (SET-001)."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime
from typing import Any


@dataclass(frozen=True)
class SettingDTO:
    """Một cấu hình hệ thống (system setting)."""

    category: str
    key: str
    value: str | int | float | bool
    label: str
    description: str | None = None
    type: str = "string"
    options: list[dict[str, str]] | None = None
    is_system_setting: bool = False
    updated_at: str | None = None
    updated_by: str | None = None

    def to_dict(self) -> dict[str, Any]:
        return {
            "category": self.category,
            "key": self.key,
            "value": self.value,
            "label": self.label,
            "description": self.description,
            "type": self.type,
            "options": self.options,
            "isSystemSetting": self.is_system_setting,
            "updatedAt": self.updated_at,
            "updatedBy": self.updated_by,
        }


@dataclass(frozen=True)
class UserPreferenceDTO:
    """Một cài đặt riêng của user."""

    key: str
    value: str | int | float | bool
    created_at: str | None = None
    updated_at: str | None = None

    def to_dict(self) -> dict[str, Any]:
        return {
            "key": self.key,
            "value": self.value,
            "createdAt": self.created_at,
            "updatedAt": self.updated_at,
        }


@dataclass(frozen=True)
class UserProfileVO:
    name: str
    email: str
    phone: str
    department: str
    role: str
    language: str
