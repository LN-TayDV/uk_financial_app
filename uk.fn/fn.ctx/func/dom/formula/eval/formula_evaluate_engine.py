"""FormulaEvaluateEngine — Java port."""
from __future__ import annotations

from typing import List, Optional

from func.dom.formula.eval.formula_eval_spec import FormulaEvalSpec
from func.dom.formula.eval.formula_evaluate_phase1 import FormulaEvaluatePhase1
from func.dom.formula.eval.formula_evaluate_phase2 import FormulaEvaluatePhase2
from func.dom.formula.eval.formula_evaluate_phase3 import FormulaEvaluatePhase3
from func.dom.formula.eval.formula_evaluate_phase4 import FormulaEvaluatePhase4
from func.dom.formula.eval.formula_evaluate_phase5 import FormulaEvaluatePhase5
from func.dom.formula.eval.formula_evaluate_phase6 import FormulaEvaluatePhase6
from func.dom.formula.eval.formula_evaluate_phase7 import FormulaEvaluatePhase7
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_evaluate_response import FormulaEvaluateResponse
from func.dom.formula.eval.formula_ui_phase import FormulaUiPhase
from func.dom.formula.formula_catalog import FormulaCatalog


class FormulaEvaluateEngine:
    @staticmethod
    def evaluate(request: FormulaEvaluateRequest) -> FormulaEvaluateResponse:
        n = request.formulaNumber
        FormulaCatalog.validateNumber(n)
        phase = FormulaUiPhase.of(n)
        if phase is FormulaUiPhase.P1:
            return FormulaEvaluatePhase1.evaluate(request)
        if phase is FormulaUiPhase.P2:
            return FormulaEvaluatePhase2.evaluate(request)
        if phase is FormulaUiPhase.P3:
            return FormulaEvaluatePhase3.evaluate(request)
        if phase is FormulaUiPhase.P4:
            return FormulaEvaluatePhase4.evaluate(request)
        if phase is FormulaUiPhase.P5:
            return FormulaEvaluatePhase5.evaluate(request)
        if phase is FormulaUiPhase.P6:
            return FormulaEvaluatePhase6.evaluate(request)
        if phase is FormulaUiPhase.P7:
            return FormulaEvaluatePhase7.evaluate(request)
        return FormulaEvaluateResponse.unsupported(n, phase.id())

    @staticmethod
    def specsForPhase(phaseId: int) -> List[FormulaEvalSpec]:
        phase = FormulaUiPhase.byId(phaseId)
        if phase is FormulaUiPhase.P1:
            return FormulaEvaluatePhase1.specs()
        if phase is FormulaUiPhase.P2:
            return FormulaEvaluatePhase2.specs()
        if phase is FormulaUiPhase.P3:
            return FormulaEvaluatePhase3.specs()
        if phase is FormulaUiPhase.P4:
            return FormulaEvaluatePhase4.specs()
        if phase is FormulaUiPhase.P5:
            return FormulaEvaluatePhase5.specs()
        if phase is FormulaUiPhase.P6:
            return FormulaEvaluatePhase6.specs()
        if phase is FormulaUiPhase.P7:
            return FormulaEvaluatePhase7.specs()
        return []

    @staticmethod
    def isSupported(formulaNumber: int) -> bool:
        FormulaCatalog.validateNumber(formulaNumber)
        phase = FormulaUiPhase.of(formulaNumber)
        if phase is FormulaUiPhase.P1:
            return FormulaEvaluatePhase1.supports(formulaNumber)
        if phase is FormulaUiPhase.P2:
            return FormulaEvaluatePhase2.supports(formulaNumber)
        if phase is FormulaUiPhase.P3:
            return FormulaEvaluatePhase3.supports(formulaNumber)
        if phase is FormulaUiPhase.P4:
            return FormulaEvaluatePhase4.supports(formulaNumber)
        if phase is FormulaUiPhase.P5:
            return FormulaEvaluatePhase5.supports(formulaNumber)
        if phase is FormulaUiPhase.P6:
            return FormulaEvaluatePhase6.supports(formulaNumber)
        if phase is FormulaUiPhase.P7:
            return FormulaEvaluatePhase7.supports(formulaNumber)
        return False

    @staticmethod
    def specFor(formulaNumber: int) -> Optional[FormulaEvalSpec]:
        FormulaCatalog.validateNumber(formulaNumber)
        if not FormulaEvaluateEngine.isSupported(formulaNumber):
            return None
        phase_id = FormulaUiPhase.of(formulaNumber).id()
        for s in FormulaEvaluateEngine.specsForPhase(phase_id):
            if s.formulaNumber == formulaNumber:
                return s
        return None
