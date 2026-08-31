"""FormulaReviewGroupGoldenCases — Java port (anchor G1–G20 subset fully portable)."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import List, Mapping, Optional, Sequence

from func.dom.formula.eval.formula_eval_test_support import FormulaEvalTestSupport
from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest


class FormulaReviewGroupGoldenCases:
    @dataclass(frozen=True, slots=True)
    class GroupCase:
        reviewGroupId: int
        id: str
        titleVi: str
        request: FormulaEvaluateRequest
        expected: float
        tolerance: float

    @staticmethod
    def _bd(v: str) -> Decimal:
        return Decimal(v)

    @staticmethod
    def all() -> List["FormulaReviewGroupGoldenCases.GroupCase"]:
        bd = FormulaReviewGroupGoldenCases._bd
        tol = FormulaEvalTestSupport.DEFAULT_TOL
        GC = FormulaReviewGroupGoldenCases.GroupCase
        return [
            GC(
                1,
                "RG-G1-11",
                "G1 #11 Current Ratio = CA/CL",
                FormulaEvaluateRequest(11, {"currentAssets": bd("100"), "currentLiabilities": bd("40")}),
                2.5,
                tol,
            ),
            GC(
                2,
                "RG-G2-27",
                "G2 #27 P/E = Price/EPS",
                FormulaEvaluateRequest(27, {"price": bd("25"), "eps": bd("5")}),
                5.0,
                tol,
            ),
            GC(
                3,
                "RG-G3-53",
                "G3 #53 Gordon P0 = D1/(k-g)",
                FormulaEvaluateRequest(
                    53,
                    {"dividend1": bd("2"), "requiredReturn": bd("0.10"), "growth": bd("0.04")},
                ),
                33.333333333333336,
                1e-4,
            ),
            GC(
                4,
                "RG-G4-81",
                "G4 #81 CAPM E(R) = Rf + β(Rm-Rf)",
                FormulaEvaluateRequest(
                    81,
                    {"riskFree": bd("0.03"), "beta": bd("1.2"), "marketReturn": bd("0.10")},
                ),
                0.114,
                1e-4,
            ),
        ]

    @staticmethod
    def runCase(c: "FormulaReviewGroupGoldenCases.GroupCase") -> None:
        r = FormulaEvaluateEngine.evaluate(c.request)
        FormulaEvalTestSupport.assertSupportedOk(r, c.id)
        FormulaEvalTestSupport.assertNear(c.id, c.expected, float(r.result), c.tolerance)

    @staticmethod
    def runAll() -> None:
        for c in FormulaReviewGroupGoldenCases.all():
            FormulaReviewGroupGoldenCases.runCase(c)
