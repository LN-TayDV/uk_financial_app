"""FormulaEvaluateCatalogChecks — Java port."""
from __future__ import annotations

from collections import defaultdict
from typing import Dict, List

from func.dom.formula.eval.formula_eval_test_support import FormulaEvalTestSupport
from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
from func.dom.formula.eval.formula_evaluate_golden_cases import FormulaEvaluateGoldenCases
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_evaluate_validation_cases import (
    FormulaEvaluateValidationCases,
)
from func.dom.formula.eval.formula_extended_golden_cases import FormulaExtendedGoldenCases
from func.dom.formula.eval.formula_review_group_golden_cases import (
    FormulaReviewGroupGoldenCases,
)
from func.dom.formula.formula_errors import FormulaErrors


class FormulaEvaluateCatalogChecks:
    @staticmethod
    def main(args: List[str] | None = None) -> None:
        args = args or []
        fail_on_smoke = len(args) == 0 or args[0] != "--report-only"
        print("=== Formula Evaluate Catalog Checks (510 catalog / 496 evaluate) ===")
        FormulaEvaluateCatalogChecks._checkCatalogIntegrity()
        FormulaEvaluateCatalogChecks._checkReservedUnsupported()
        FormulaEvaluateValidationCases.runAll()
        print(f"OK validation cases — {len(FormulaEvaluateValidationCases.all())} cases")
        FormulaReviewGroupGoldenCases.runAll()
        print(f"OK review group anchor — {len(FormulaReviewGroupGoldenCases.all())} cases")
        FormulaExtendedGoldenCases.runAll()
        print(f"OK extended golden — {len(FormulaExtendedGoldenCases.all())} cases")
        print(f"OK golden total — {FormulaEvaluateGoldenCases.TOTAL_COUNT} textbook evaluate cases")
        report = FormulaEvaluateCatalogChecks.smokeAllSpecs()
        FormulaEvaluateCatalogChecks._printSmokeReport(report)
        if fail_on_smoke:
            bad: List[FormulaEvalTestSupport.SmokeOutcome] = []
            for kind in (
                    FormulaEvalTestSupport.OutcomeKind.SPEC_DEFECT,
                    FormulaEvalTestSupport.OutcomeKind.USER_VALIDATION,
                    FormulaEvalTestSupport.OutcomeKind.UNSUPPORTED,
                    FormulaEvalTestSupport.OutcomeKind.UNEXPECTED,
            ):
                bad.extend(report.get(kind, []))
            if bad:
                raise FormulaErrors.benchmarkFailed(
                    f"Smoke evaluate: {len(bad)} công thức fail với default spec."
                )
        print("OK FormulaEvaluateCatalogChecks — all gates passed")

    @staticmethod
    def _checkCatalogIntegrity() -> None:
        FormulaEvalTestSupport.assertCatalogBounds()
        count = FormulaEvalTestSupport.specCount()
        if count != FormulaEvalTestSupport.EVALUATE_READY:
            raise FormulaErrors.benchmarkFailed(
                f"Spec count = {count}, kỳ vọng {FormulaEvalTestSupport.EVALUATE_READY}"
            )
        print(f"OK catalog integrity — {count} FormulaEvalSpec")

    @staticmethod
    def _checkReservedUnsupported() -> None:
        for n in FormulaEvalTestSupport.RESERVED:
            if FormulaEvaluateEngine.isSupported(n):
                raise FormulaErrors.benchmarkFailed(f"#{n} reserved nhưng isSupported=true")
            r = FormulaEvalTestSupport.evaluateLikeApi(FormulaEvaluateRequest(n, {}))
            if r.supported:
                raise FormulaErrors.benchmarkFailed(f"#{n} reserved nhưng evaluate supported=true")
        print(f"OK reserved slots — {len(FormulaEvalTestSupport.RESERVED)} unsupported")

    @staticmethod
    def smokeAllSpecs() -> Dict[FormulaEvalTestSupport.OutcomeKind, List[FormulaEvalTestSupport.SmokeOutcome]]:
        by_kind: Dict[FormulaEvalTestSupport.OutcomeKind, List[FormulaEvalTestSupport.SmokeOutcome]] = defaultdict(list)
        for spec in FormulaEvalTestSupport.allSpecsList():
            o = FormulaEvalTestSupport.smokeEvaluateSpec(spec)
            by_kind[o.kind].append(o)
        return by_kind

    @staticmethod
    def _printSmokeReport(report) -> None:
        for kind in FormulaEvalTestSupport.OutcomeKind:
            items = report.get(kind, [])
            print(f"  smoke {kind.name}: {len(items)}")
