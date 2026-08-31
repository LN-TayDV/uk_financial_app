"""nts.arc.primitive.PrimitiveValueUtil — Java path parity."""
from __future__ import annotations

from typing import Callable, TypeVar

from nts.arc.primitive.primitive_value_constraint_exception import PrimitiveValueConstraintException

V = TypeVar("V")


class PrimitiveValueUtil:
    @staticmethod
    def getStringMaxLength(string_primitive_class: type) -> int:
        max_len = getattr(string_primitive_class, "STRING_MAX_LENGTH", None)
        if max_len is None:
            raise RuntimeError(f"Max length is not defined on: {string_primitive_class.__name__}")
        return int(max_len)

    @staticmethod
    def createWithValidate(
        pv_constructor: Callable[[], V],
        error_handler: Callable[[PrimitiveValueConstraintException], None],
    ) -> V | None:
        pv = pv_constructor()
        try:
            pv.validate()  # type: ignore[attr-defined]
            return pv
        except PrimitiveValueConstraintException as ex:
            error_handler(ex)
            return None
