"""FormulaEvalTestSupport — Java port."""
from __future__ import annotations

from decimal import Decimal
from enum import Enum, auto
from typing import Dict, Iterator, List, Optional

from func.dom.formula.eval.formula_eval_spec import FormulaEvalSpec
from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_evaluate_response import FormulaEvaluateResponse
from func.dom.formula.eval.formula_ui_phase import FormulaUiPhase
from func.dom.formula.formula_catalog import FormulaCatalog
from func.dom.formula.formula_errors import FormulaErrors


class FormulaEvalTestSupport:
    CATALOG_TOTAL = FormulaCatalog.MAX
    EVALUATE_READY = 496
    DEFAULT_TOL = 1e-6
    RESERVED = (151, 152, 153, 154, 155, 156, 157, 158, 159, 250, 251, 252, 253, 254)

    class OutcomeKind(Enum):
        OK = auto()
        SPEC_DEFECT = auto()
        USER_VALIDATION = auto()
        UNSUPPORTED = auto()
        UNEXPECTED = auto()

    class SmokeOutcome:
        __slots__ = ("formulaNumber", "kind", "reasonVi", "userMessage")

        def __init__(self, formulaNumber: int, kind, reasonVi: str, userMessage: Optional[str]):
            self.formulaNumber = formulaNumber
            self.kind = kind
            self.reasonVi = reasonVi
            self.userMessage = userMessage

    @staticmethod
    def allSpecs() -> Iterator[FormulaEvalSpec]:
        for phase in range(1, 6):
            yield from FormulaEvaluateEngine.specsForPhase(phase)

    @staticmethod
    def allSpecsList() -> List[FormulaEvalSpec]:
        return list(FormulaEvalTestSupport.allSpecs())

    @staticmethod
    def specCount() -> int:
        return len(FormulaEvalTestSupport.allSpecsList())

    @staticmethod
    def paramsFromSpec(spec: FormulaEvalSpec) -> Dict[str, Decimal]:
        return {p.key: Decimal(p.defaultValue) for p in spec.params}

    @staticmethod
    def parseCsv(csv: Optional[str]) -> Optional[List[Decimal]]:
        if csv is None or not str(csv).strip():
            return None
        return [Decimal(part.strip()) for part in csv.split(",")]

    @staticmethod
    def requestFromSpec(spec: FormulaEvalSpec) -> FormulaEvaluateRequest:
        return FormulaEvaluateRequest(
            spec.formulaNumber,
            FormulaEvalTestSupport.paramsFromSpec(spec),
            FormulaEvalTestSupport.parseCsv(spec.defaultCashFlows) if spec.requiresCashFlows else None,
            FormulaEvalTestSupport.parseCsv(spec.defaultCashFlows2) if spec.requiresCashFlows2 else None,
            FormulaEvalTestSupport.parseCsv(spec.defaultCashFlows3) if spec.requiresCashFlows3 else None,
        )

    @staticmethod
    def evaluateLikeApi(request: FormulaEvaluateRequest) -> FormulaEvaluateResponse:
        try:
            return FormulaEvaluateEngine.evaluate(request)
        except (ValueError, TypeError) as ex:
            n = request.formulaNumber
            phase = FormulaUiPhase.of(n).id()
            return FormulaEvaluateResponse.validationError(n, phase, str(ex))

    @staticmethod
    def csvLength(csv: Optional[str]) -> int:
        arr = FormulaEvalTestSupport.parseCsv(csv)
        return 0 if arr is None else len(arr)

    @staticmethod
    def specDefaultDefect(spec: FormulaEvalSpec) -> Optional[str]:
        n = spec.formulaNumber
        if spec.requiresCashFlows and (not spec.defaultCashFlows or not spec.defaultCashFlows.strip()):
            return f"#{n}: spec thiếu defaultCashFlows"
        if spec.requiresCashFlows2 and (not spec.defaultCashFlows2 or not spec.defaultCashFlows2.strip()):
            return f"#{n}: spec thiếu defaultCashFlows2"
        if spec.requiresCashFlows3 and (not spec.defaultCashFlows3 or not spec.defaultCashFlows3.strip()):
            return f"#{n}: spec thiếu defaultCashFlows3"
        for p in spec.params:
            if p.defaultValue is None or not str(p.defaultValue).strip():
                return f'#{n}: tham số "{p.key}" thiếu defaultValue trong spec.'
        return None

    @staticmethod
    def smokeEvaluateSpec(spec: FormulaEvalSpec) -> "FormulaEvalTestSupport.SmokeOutcome":
        n = spec.formulaNumber
        defect = FormulaEvalTestSupport.specDefaultDefect(spec)
        if defect is not None:
            return FormulaEvalTestSupport.SmokeOutcome(
                n, FormulaEvalTestSupport.OutcomeKind.SPEC_DEFECT, defect, defect
            )
        r = FormulaEvalTestSupport.evaluateLikeApi(FormulaEvalTestSupport.requestFromSpec(spec))
        if not r.supported:
            msg = r.message or "(không có message)"
            if "chưa khả dụng" in msg or "chưa được triển khai" in msg:
                return FormulaEvalTestSupport.SmokeOutcome(
                    n, FormulaEvalTestSupport.OutcomeKind.UNSUPPORTED, f"unsupported: {msg}", msg
                )
            return FormulaEvalTestSupport.SmokeOutcome(
                n, FormulaEvalTestSupport.OutcomeKind.USER_VALIDATION, msg, msg
            )
        if r.result is None:
            return FormulaEvalTestSupport.SmokeOutcome(
                n, FormulaEvalTestSupport.OutcomeKind.UNEXPECTED, "supported=true nhưng result=null", None
            )
        return FormulaEvalTestSupport.SmokeOutcome(
            n, FormulaEvalTestSupport.OutcomeKind.OK, f"OK — {r.result}", None
        )

    @staticmethod
    def assertNear(label: str, expected: float, actual: float, tol: float) -> None:
        if abs(expected - actual) > tol:
            raise FormulaErrors.benchmarkMismatch(label, expected, actual)

    @staticmethod
    def assertSupportedOk(r: FormulaEvaluateResponse, label: str) -> None:
        if not r.supported or r.result is None:
            raise FormulaErrors.benchmarkFailed(
                f"{label} — supported={r.supported}, message={r.message}"
            )

    @staticmethod
    def assertCatalogBounds() -> None:
        # MAX was 510 through the original corporate-finance catalog; Phase A of the Financial
        # Econometrics integration (docs/research/FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md)
        # added an additive STATISTICAL_DIAGNOSTICS range #511-519 (own dispatch phase, phases
        # 1-5 untouched), and a further additive CBM_VALUATION_MODEL range #520-521 (own dispatch
        # phase, phases 1-6 untouched) followed — 521 is the new, intentional upper bound, not a
        # regression.
        if FormulaCatalog.MIN != 1 or FormulaCatalog.MAX != 521:
            raise FormulaErrors.benchmarkFailed("FormulaCatalog range expected 1–521")

    @staticmethod
    def isReserved(formulaNumber: int) -> bool:
        return formulaNumber in FormulaEvalTestSupport.RESERVED
