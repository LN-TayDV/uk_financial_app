"""nts.arc.validate.PrimitiveValueConstraintService — constraint metadata helpers."""
from __future__ import annotations

from typing import Any, Callable

from nts.arc.validate.msg_id_resolver import MsgIdResolver


class PrimitiveValueConstraintService:
    GET_CONST_ANNOS: Callable[[type], list[Any]] = lambda pv_class: list(
        getattr(pv_class, "CONSTRAINTS", []) or []
    )
    GET_CONST_TEXT: Callable[[type], str | None] = lambda pv_class: getattr(
        pv_class, "CONSTRAINT_TEXT", None
    )

    @staticmethod
    def getConstraintAnnotations(pv_class: type) -> list[Any]:
        return PrimitiveValueConstraintService.GET_CONST_ANNOS(pv_class)

    @staticmethod
    def getConstraintText(pv_class: type) -> str | None:
        return PrimitiveValueConstraintService.GET_CONST_TEXT(pv_class)

    @staticmethod
    def getMessageId(pv_class: type) -> str | None:
        return MsgIdResolver.resolve(pv_class)

    class ConstraintTexts:
        STRING_ANY: Callable[[list[Any]], str] = lambda p: ""
        INTEGER: Callable[[list[Any]], str] = lambda p: ""
        DECIMAL: Callable[[list[Any]], str] = lambda p: ""

    class ConstraintsByType:
        MAP: dict[type, Callable[[type], str | None]] = {}
