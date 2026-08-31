"""nts.arc.validate.PrimitiveValueConstraintResolver."""
from __future__ import annotations

from nts.arc.validate.primitive_value_class_locator import PrimitiveValueClassLocator
from nts.arc.validate.primitive_value_constraint_dto import PrimitiveValueConstraintDto
from nts.arc.validate.primitive_value_constraint_mapper import PrimitiveValueConstraintMapper
from nts.arc.validate.primitive_value_fqcn import PrimitiveValueFqcn


class PrimitiveValueConstraintResolver:
    def __init__(self, class_locator: PrimitiveValueClassLocator | None = None) -> None:
        self.classLocator = class_locator or PrimitiveValueClassLocator()

    def resolveList(self, codes: list[str] | None) -> list[PrimitiveValueConstraintDto]:
        if not codes:
            return []
        merged: dict[str, PrimitiveValueConstraintDto] = {}
        for code in codes:
            dto = self._resolveOne(code)
            if dto is not None and dto.itemCode:
                merged[dto.itemCode] = dto
        return list(merged.values())

    def _resolveOne(self, fqcn: str) -> PrimitiveValueConstraintDto | None:
        if not PrimitiveValueFqcn.isFqcn(fqcn):
            return None
        located = self.classLocator.locate(fqcn)
        if located is None:
            return None
        return PrimitiveValueConstraintMapper.map(located)
