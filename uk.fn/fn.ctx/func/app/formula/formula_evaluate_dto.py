"""FormulaEvaluateDto — REST DTOs for generic formula evaluate (#1–510 phased)."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import List, Mapping, Optional, Sequence

from func.dom.formula.eval.formula_eval_param_spec import FormulaEvalParamSpec
from func.dom.formula.eval.formula_eval_spec import FormulaEvalSpec
from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_evaluate_response import FormulaEvaluateResponse
from func.dom.formula.eval.formula_ui_phase import FormulaUiPhase


class FormulaEvaluateDto:
    def __init__(self) -> None:
        raise TypeError("FormulaEvaluateDto is a static utility class")

    @dataclass(frozen=True, slots=True)
    class EvaluateRequest:
        formulaNumber: int
        params: Mapping[str, Decimal]
        cashFlows: Optional[Sequence[Decimal]] = None
        cashFlows2: Optional[Sequence[Decimal]] = None
        cashFlows3: Optional[Sequence[Decimal]] = None

        def toDomain(self) -> FormulaEvaluateRequest:
            return FormulaEvaluateRequest(
                self.formulaNumber,
                self.params,
                self.cashFlows,
                self.cashFlows2,
                self.cashFlows3,
            )

    @dataclass(frozen=True, slots=True)
    class EvaluateResponse:
        formulaNumber: int
        phase: int
        supported: bool
        result: Optional[Decimal]
        message: Optional[str]

        @staticmethod
        def from_(r: FormulaEvaluateResponse) -> "FormulaEvaluateDto.EvaluateResponse":
            return FormulaEvaluateDto.EvaluateResponse(
                r.formulaNumber, r.phase, r.supported, r.result, r.message
            )

    @dataclass(frozen=True, slots=True)
    class ParamSpecDto:
        key: str
        label: str
        defaultValue: str

        @staticmethod
        def from_(s: FormulaEvalParamSpec) -> "FormulaEvaluateDto.ParamSpecDto":
            return FormulaEvaluateDto.ParamSpecDto(s.key, s.label, s.defaultValue)

    @dataclass(frozen=True, slots=True)
    class SpecDto:
        formulaNumber: int
        params: tuple
        requiresCashFlows: bool
        requiresCashFlows2: bool
        requiresCashFlows3: bool
        requiresPeriods: bool
        defaultCashFlows: str
        defaultCashFlows2: str
        defaultCashFlows3: str

        @staticmethod
        def from_(s: FormulaEvalSpec) -> "FormulaEvaluateDto.SpecDto":
            params = tuple(FormulaEvaluateDto.ParamSpecDto.from_(p) for p in s.params)
            return FormulaEvaluateDto.SpecDto(
                s.formulaNumber,
                params,
                s.requiresCashFlows,
                s.requiresCashFlows2,
                s.requiresCashFlows3,
                s.requiresPeriods,
                s.defaultCashFlows,
                s.defaultCashFlows2,
                s.defaultCashFlows3,
            )

    @dataclass(frozen=True, slots=True)
    class PhaseInfoDto:
        id: int
        start: int
        end: int
        label: str
        evaluateReady: bool

        @staticmethod
        def from_(phase: FormulaUiPhase, evaluateReady: bool) -> "FormulaEvaluateDto.PhaseInfoDto":
            return FormulaEvaluateDto.PhaseInfoDto(
                phase.id(), phase.start(), phase.end(), phase.label(), evaluateReady
            )

    @staticmethod
    def evaluate(request: "FormulaEvaluateDto.EvaluateRequest") -> "FormulaEvaluateDto.EvaluateResponse":
        try:
            return FormulaEvaluateDto.EvaluateResponse.from_(
                FormulaEvaluateEngine.evaluate(request.toDomain())
            )
        except ValueError as ex:
            n = request.formulaNumber
            phase_id = FormulaUiPhase.of(n).id()
            return FormulaEvaluateDto.EvaluateResponse(n, phase_id, False, None, str(ex))

    @staticmethod
    def specsForPhase(phaseId: int) -> List["FormulaEvaluateDto.SpecDto"]:
        return [FormulaEvaluateDto.SpecDto.from_(s) for s in FormulaEvaluateEngine.specsForPhase(phaseId)]

    @staticmethod
    def allPhases() -> List["FormulaEvaluateDto.PhaseInfoDto"]:
        return [
            FormulaEvaluateDto.PhaseInfoDto.from_(FormulaUiPhase.P1, True),
            FormulaEvaluateDto.PhaseInfoDto.from_(FormulaUiPhase.P2, True),
            FormulaEvaluateDto.PhaseInfoDto.from_(FormulaUiPhase.P3, True),
            FormulaEvaluateDto.PhaseInfoDto.from_(FormulaUiPhase.P4, True),
            FormulaEvaluateDto.PhaseInfoDto.from_(FormulaUiPhase.P5, True),
        ]
