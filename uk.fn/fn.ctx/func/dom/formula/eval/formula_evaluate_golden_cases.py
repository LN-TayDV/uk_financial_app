"""FormulaEvaluateGoldenCases — Java port."""
from __future__ import annotations

from typing import List

from func.dom.formula.eval.formula_extended_golden_cases import FormulaExtendedGoldenCases
from func.dom.formula.eval.formula_review_group_golden_cases import (
    FormulaReviewGroupGoldenCases,
)


class FormulaEvaluateGoldenCases:
    ANCHOR_COUNT = 20
    EXTENDED_COUNT = 80
    TOTAL_COUNT = ANCHOR_COUNT + EXTENDED_COUNT

    @staticmethod
    def all() -> List[FormulaReviewGroupGoldenCases.GroupCase]:
        return list(FormulaReviewGroupGoldenCases.all()) + list(FormulaExtendedGoldenCases.all())

    @staticmethod
    def runAll() -> None:
        for c in FormulaEvaluateGoldenCases.all():
            FormulaReviewGroupGoldenCases.runCase(c)
