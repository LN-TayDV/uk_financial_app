"""FormulaUiPhase — Java enum port."""
from __future__ import annotations

from enum import Enum

from func.dom.formula.formula_errors import FormulaErrors


class FormulaUiPhase(Enum):
    P1 = (1, 70, "Phase 1 — Ross core (#1–70)")
    P2 = (71, 205, "Phase 2 — Risk, capital, leverage (#71–205)")
    P3 = (206, 405, "Phase 3 — Portfolio, valuation, extensions (#206–405)")
    P4 = (406, 455, "Phase 4 — Academic & quant (#406–455)")
    P5 = (456, 510, "Phase 5 — Capital structure & scenario (#456–510)")
    P6 = (511, 519, "Phase 6 — Statistical diagnostics (#511–519)")
    P7 = (520, 521, "Phase 7 — CBM valuation model (#520–521)")

    def __init__(self, start: int, end: int, label: str) -> None:
        self._start = start
        self._end = end
        self._label = label

    def start(self) -> int:
        return self._start

    def end(self) -> int:
        return self._end

    def label(self) -> str:
        return self._label

    def id(self) -> int:
        return list(FormulaUiPhase).index(self) + 1

    @staticmethod
    def of(formulaNumber: int) -> "FormulaUiPhase":
        for phase in FormulaUiPhase:
            if phase._start <= formulaNumber <= phase._end:
                return phase
        raise FormulaErrors.formulaOutOfPhaseRange(formulaNumber)

    @staticmethod
    def byId(phaseId: int) -> "FormulaUiPhase":
        mapping = {
            1: FormulaUiPhase.P1,
            2: FormulaUiPhase.P2,
            3: FormulaUiPhase.P3,
            4: FormulaUiPhase.P4,
            5: FormulaUiPhase.P5,
            6: FormulaUiPhase.P6,
            7: FormulaUiPhase.P7,
        }
        if phaseId not in mapping:
            raise FormulaErrors.invalidPhaseId(phaseId)
        return mapping[phaseId]
