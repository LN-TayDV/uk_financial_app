"""nts.arc.validate.ConstraintWebService."""
from __future__ import annotations

from nts.arc.validate.primitive_value_constraint_dto import PrimitiveValueConstraintDto
from nts.arc.validate.primitive_value_constraint_resolver import PrimitiveValueConstraintResolver


class ConstraintWebService:
    def __init__(self, constraint_resolver: PrimitiveValueConstraintResolver | None = None) -> None:
        self.constraintResolver = constraint_resolver or PrimitiveValueConstraintResolver()

    def getlist(self, codes: list[str] | None = None) -> list[PrimitiveValueConstraintDto]:
        if codes is None or len(codes) == 0:
            return []
        return self.constraintResolver.resolveList(codes)

    def getList(self, codes: list[str] | None = None) -> list[PrimitiveValueConstraintDto]:
        return self.getlist(codes)
