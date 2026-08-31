"""nts.arc.layer.app.command — use-case / command handler base."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Generic, TypeVar

from nts.arc.layer.app.command.java_type_result import JavaTypeResult

InT = TypeVar("InT")
OutT = TypeVar("OutT")


class CommandHandler(ABC, Generic[InT, OutT]):
    """Java CommandHandler parity — one handle() per use case."""

    @abstractmethod
    def handle(self, command: InT) -> OutT: ...


# Alias used in newer docs
UseCase = CommandHandler

__all__ = ["CommandHandler", "JavaTypeResult", "UseCase"]
