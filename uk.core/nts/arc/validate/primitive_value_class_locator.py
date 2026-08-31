"""nts.arc.validate.PrimitiveValueClassLocator."""
from __future__ import annotations

from typing import Optional

from nts.arc.validate.primitive_value_class_registry import PrimitiveValueClassRegistry


class PrimitiveValueClassLocator:
    def locate(self, fqcn: str) -> Optional[type]:
        return PrimitiveValueClassRegistry.resolve(fqcn)
