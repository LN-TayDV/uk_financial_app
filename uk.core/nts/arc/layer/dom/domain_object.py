"""nts.arc.layer.dom.DomainObject — Java path parity."""
from __future__ import annotations

from abc import ABC


class DomainObject(ABC):
    def validate(self) -> None:
        """CompositeObjectValidationService stub — override in subclasses as needed."""
        return None
