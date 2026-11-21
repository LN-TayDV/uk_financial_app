"""FormulaEvaluateResponse — Java record port."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Optional


@dataclass(frozen=True, slots=True)
class FormulaEvaluateResponse:
    formulaNumber: int
    phase: int
    supported: bool
    result: Optional[Decimal]
    message: Optional[str]

    @staticmethod
    def ok(formulaNumber: int, phase: int, result: Decimal) -> "FormulaEvaluateResponse":
        return FormulaEvaluateResponse(formulaNumber, phase, True, result, None)

    @staticmethod
    def unsupported(formulaNumber: int, phase: int) -> "FormulaEvaluateResponse":
        return FormulaEvaluateResponse(
            formulaNumber,
            phase,
            False,
            None,
            f"Máy tính cho công thức #{formulaNumber}"
            " chưa khả dụng ở phase hiện tại. Quý vị vui lòng chọn phase phù hợp hoặc thử lại sau.",
        )

    @staticmethod
    def validationError(formulaNumber: int, phase: int, message: str) -> "FormulaEvaluateResponse":
        return FormulaEvaluateResponse(formulaNumber, phase, False, None, message)
