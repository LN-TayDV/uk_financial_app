"""nts.arc.layer.app.command.JavaTypeResult."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Generic, TypeVar

V = TypeVar("V")


@dataclass(frozen=True, slots=True)
class JavaTypeResult(Generic[V]):
    value: V

    def commandResult(self) -> bool:  # noqa: N802
        return True

