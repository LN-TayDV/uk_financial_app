"""FormulaEvaluateValidationCases — Java port (anchor subset; full suite residual)."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from enum import Enum
from typing import List, Mapping, Optional, Sequence

from func.dom.formula.eval.formula_eval_test_support import FormulaEvalTestSupport
from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest


class FormulaEvaluateValidationCases:
    class ExpectKind(Enum):
        SUCCESS = "SUCCESS"
        USER_ERROR = "USER_ERROR"
        UNSUPPORTED = "UNSUPPORTED"

    @dataclass(frozen=True, slots=True)
    class Case:
        id: str
        titleVi: str
        whenCorrectVi: str
        whenWrongVi: str
        request: FormulaEvaluateRequest
        expect: "FormulaEvaluateValidationCases.ExpectKind"
        expectedValue: Optional[float]
        tolerance: float
        messageFragment: Optional[str]

        @staticmethod
        def success(
            id: str,
            titleVi: str,
            whenCorrectVi: str,
            formulaNumber: int,
            params: Mapping[str, Decimal],
            cf: Optional[Sequence[Decimal]],
            cf2: Optional[Sequence[Decimal]],
            cf3: Optional[Sequence[Decimal]],
            expected: float,
            tol: float,
        ) -> "FormulaEvaluateValidationCases.Case":
            return FormulaEvaluateValidationCases.Case(
                id,
                titleVi,
                whenCorrectVi,
                "N/A — case kiểm tra đầu vào đúng.",
                FormulaEvaluateRequest(formulaNumber, params, cf, cf2, cf3),
                FormulaEvaluateValidationCases.ExpectKind.SUCCESS,
                expected,
                tol,
                None,
            )

        @staticmethod
        def userError(
            id: str,
            titleVi: str,
            whenCorrectVi: str,
            whenWrongVi: str,
            wrongRequest: FormulaEvaluateRequest,
            messageFragment: str,
        ) -> "FormulaEvaluateValidationCases.Case":
            return FormulaEvaluateValidationCases.Case(
                id,
                titleVi,
                whenCorrectVi,
                whenWrongVi,
                wrongRequest,
                FormulaEvaluateValidationCases.ExpectKind.USER_ERROR,
                None,
                0.0,
                messageFragment,
            )

    @staticmethod
    def _bd(v: str) -> Decimal:
        return Decimal(v)

    @staticmethod
    def _arr(*values: str) -> list[Decimal]:
        return [Decimal(v) for v in values]

    @staticmethod
    def all() -> List["FormulaEvaluateValidationCases.Case"]:
        bd = FormulaEvaluateValidationCases._bd
        arr = FormulaEvaluateValidationCases._arr
        tol = FormulaEvalTestSupport.DEFAULT_TOL
        Case = FormulaEvaluateValidationCases.Case
        return [
            Case.success(
                "G-206",
                "#206 Portfolio beta Σ Wi βi",
                "Đúng: Wi (2) và βi (2) cùng độ dài → βp = 0.6·1.2 + 0.4·0.8 = 1.04.",
                206,
                {},
                arr("0.6", "0.4"),
                arr("1.2", "0.8"),
                None,
                1.04,
                tol,
            ),
            Case.success(
                "G-207",
                "#207 Portfolio expected return Σ Wi E(Ri)",
                "Đúng: Wi và Ri đủ 2 phần tử → E(Rp) = 0.6·0.10 + 0.4·0.12 = 0.108.",
                207,
                {},
                arr("0.6", "0.4"),
                arr("0.10", "0.12"),
                None,
                0.108,
                tol,
            ),
            Case.success(
                "G-81",
                "#81 CAPM E(R) = Rf + β(Rm − Rf)",
                "Đúng: Rf=0.03, β=1.2, Rm=0.10 → 0.03 + 1.2·0.07 = 0.114.",
                81,
                {"riskFree": bd("0.03"), "beta": bd("1.2"), "marketReturn": bd("0.10")},
                None,
                None,
                None,
                0.114,
                tol,
            ),
            Case.userError(
                "V-206-LEN",
                "#206 — độ dài CF ≠ CF2",
                "Đúng: Wi và βi phải cùng số tài sản.",
                "Sai: CF dài hơn CF2 → engine báo cùng độ dài.",
                FormulaEvaluateRequest(
                    206,
                    {},
                    arr("-100", "30", "40", "50"),
                    arr("0.08", "0.12"),
                    None,
                ),
                "cùng độ dài",
            ),
        ]

    @staticmethod
    def runAll() -> None:
        for c in FormulaEvaluateValidationCases.all():
            if c.expect == FormulaEvaluateValidationCases.ExpectKind.SUCCESS:
                r = FormulaEvaluateEngine.evaluate(c.request)
                FormulaEvalTestSupport.assertSupportedOk(r, c.id)
                assert c.expectedValue is not None
                FormulaEvalTestSupport.assertNear(
                    c.id, c.expectedValue, float(r.result), c.tolerance
                )
            elif c.expect == FormulaEvaluateValidationCases.ExpectKind.USER_ERROR:
                try:
                    FormulaEvaluateEngine.evaluate(c.request)
                    raise AssertionError(f"{c.id}: expected user error")
                except ValueError as ex:
                    msg = str(ex)
                    assert c.messageFragment is not None and c.messageFragment in msg, (
                        f"{c.id}: missing fragment {c.messageFragment!r} in {msg!r}"
                    )
