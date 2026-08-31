"""nts.arc.validate.PrimitiveValueConstraintMapper."""
from __future__ import annotations

from typing import Optional

from nts.arc.primitive import (
    DecimalPrimitiveValue,
    IntegerPrimitiveValue,
    LongPrimitiveValue,
    PrimitiveValueBase,
    StringPrimitiveValue,
)
from nts.arc.validate.primitive_value_constraint_dto import PrimitiveValueConstraintDto
from nts.arc.validate.primitive_value_constraint_service import PrimitiveValueConstraintService


class PrimitiveValueConstraintMapper:
    def __init__(self) -> None:
        raise TypeError("PrimitiveValueConstraintMapper is a utility holder")

    @staticmethod
    def map(pv_class: type | None) -> Optional[PrimitiveValueConstraintDto]:
        if pv_class is None:
            return None
        try:
            if not issubclass(pv_class, PrimitiveValueBase):
                return None
        except TypeError:
            return None

        dto = PrimitiveValueConstraintDto()
        dto.setItemCode(f"{pv_class.__module__}.{pv_class.__qualname__}")
        dto.setSimpleName(pv_class.__name__)
        dto.setRequired(False)
        dto.setMessageId(PrimitiveValueConstraintService.getMessageId(pv_class))

        if issubclass(pv_class, (IntegerPrimitiveValue, LongPrimitiveValue)):
            dto.setValueType("Integer")
            return dto
        if issubclass(pv_class, DecimalPrimitiveValue):
            dto.setValueType("Decimal")
            return dto
        if issubclass(pv_class, StringPrimitiveValue):
            dto.setValueType("String")
            max_len = getattr(pv_class, "MAX_LENGTH", None)
            if max_len is not None:
                dto.setMaxLength(int(max_len))
            return dto
        return dto
