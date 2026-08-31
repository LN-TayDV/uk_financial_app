"""FormulaEvaluateParams — Java port."""
from __future__ import annotations

from decimal import Decimal
from typing import Mapping, Optional, Sequence

from func.dom.formula.formula_errors import FormulaErrors


class FormulaEvaluateParams:
    @staticmethod
    def p(params: Mapping[str, Decimal], key: str) -> Decimal:
        value = params.get(key)
        if value is None:
            raise FormulaErrors.missingParam(key)
        return value

    @staticmethod
    def periods(params: Mapping[str, Decimal], key: str) -> int:
        return int(FormulaEvaluateParams.p(params, key))

    @staticmethod
    def optional(
        params: Mapping[str, Decimal], key: str, defaultValue: Decimal
    ) -> Decimal:
        value = params.get(key)
        return value if value is not None else defaultValue

    @staticmethod
    def requireFlows(cashFlows: Optional[Sequence[Decimal]]) -> Sequence[Decimal]:
        if cashFlows is None or len(cashFlows) == 0:
            raise FormulaErrors.cashFlowsRequired()
        return cashFlows

    @staticmethod
    def requireFlows3(cashFlows3: Optional[Sequence[Decimal]]) -> Sequence[Decimal]:
        if cashFlows3 is None or len(cashFlows3) == 0:
            raise FormulaErrors.cashFlows3Required()
        return cashFlows3
