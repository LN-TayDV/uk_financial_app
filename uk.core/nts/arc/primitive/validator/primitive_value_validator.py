"""nts.arc.primitive.validator.PrimitiveValueValidator."""
from __future__ import annotations

from abc import ABC, abstractmethod


class PrimitiveValueValidator(ABC):
    @abstractmethod
    def validate(self, value) -> None:
        ...
