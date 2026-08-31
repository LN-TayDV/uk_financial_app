"""FormulaExtendedGoldenCases — Java port (anchor subset; full 80-case suite residual)."""
from __future__ import annotations

from decimal import Decimal
from typing import List

from func.dom.formula.eval.formula_eval_test_support import FormulaEvalTestSupport
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_review_group_golden_cases import (
    FormulaReviewGroupGoldenCases,
)


class FormulaExtendedGoldenCases:
    """Ported textbook anchors used by catalog/engine checks; full suite remains residual."""

    @staticmethod
    def _bd(v: str) -> Decimal:
        return Decimal(v)

    @staticmethod
    def all() -> List[FormulaReviewGroupGoldenCases.GroupCase]:
        bd = FormulaExtendedGoldenCases._bd
        tol = FormulaEvalTestSupport.DEFAULT_TOL
        GC = FormulaReviewGroupGoldenCases.GroupCase
        return [
            GC(
                1,
                "EG-G1-01",
                "G1 #1 NWC = CA-CL",
                FormulaEvaluateRequest(
                    1, {"currentAssets": bd("100"), "currentLiabilities": bd("40")}
                ),
                60.0,
                tol,
            ),
            GC(
                1,
                "EG-G1-22",
                "G1 #22 Profit margin",
                FormulaEvaluateRequest(22, {"netIncome": bd("50"), "sales": bd("500")}),
                0.1,
                tol,
            ),
            GC(
                1,
                "EG-G1-25",
                "G1 #25 ROE",
                FormulaEvaluateRequest(25, {"netIncome": bd("50"), "equity": bd("400")}),
                0.125,
                tol,
            ),
            GC(
                2,
                "EG-G2-39",
                "G2 #39 PV perpetuity C/r",
                FormulaEvaluateRequest(39, {"cashFlow": bd("10"), "rate": bd("0.05")}),
                200.0,
                tol,
            ),
            GC(
                2,
                "EG-G2-29",
                "G2 #29 Equity multiplier",
                FormulaEvaluateRequest(29, {"assets": bd("1000"), "equity": bd("400")}),
                2.5,
                tol,
            ),
            GC(
                4,
                "EG-G4-81",
                "G4 #81 CAPM E(R) = Rf + β(Rm-Rf)",
                FormulaEvaluateRequest(
                    81,
                    {
                        "riskFree": bd("0.03"),
                        "beta": bd("1.2"),
                        "marketReturn": bd("0.10"),
                    },
                ),
                0.114,
                1e-4,
            ),
        ]

    @staticmethod
    def runAll() -> None:
        for c in FormulaExtendedGoldenCases.all():
            FormulaReviewGroupGoldenCases.runCase(c)
