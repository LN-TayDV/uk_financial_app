"""FormulaEvalSpec — Java record port."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Sequence

from func.dom.formula.eval.formula_eval_flow_defaults import FormulaEvalFlowDefaults
from func.dom.formula.eval.formula_eval_param_spec import FormulaEvalParamSpec


@dataclass(frozen=True, slots=True)
class FormulaEvalSpec:
    formulaNumber: int
    params: tuple[FormulaEvalParamSpec, ...]
    requiresCashFlows: bool
    requiresCashFlows2: bool
    requiresCashFlows3: bool
    requiresPeriods: bool
    defaultCashFlows: str
    defaultCashFlows2: str
    defaultCashFlows3: str

    @staticmethod
    def of(
        formulaNumber: int,
        params: Sequence[FormulaEvalParamSpec],
        requiresCashFlows: bool,
        requiresCashFlows2: bool,
        requiresCashFlows3: bool,
        requiresPeriods: bool,
    ) -> "FormulaEvalSpec":
        return FormulaEvalSpec(
            formulaNumber,
            tuple(params),
            requiresCashFlows,
            requiresCashFlows2,
            requiresCashFlows3,
            requiresPeriods,
            FormulaEvalFlowDefaults.defaultCashFlows(
                requiresCashFlows, requiresCashFlows2, requiresCashFlows3
            ),
            FormulaEvalFlowDefaults.defaultCashFlows2(requiresCashFlows2),
            FormulaEvalFlowDefaults.defaultCashFlows3(requiresCashFlows3),
        )

    @staticmethod
    def withFlowDefaults(
        formulaNumber: int,
        params: Sequence[FormulaEvalParamSpec],
        requiresCashFlows: bool,
        requiresCashFlows2: bool,
        requiresCashFlows3: bool,
        requiresPeriods: bool,
        defaultCashFlows: str,
        defaultCashFlows2: str,
        defaultCashFlows3: str,
    ) -> "FormulaEvalSpec":
        return FormulaEvalSpec(
            formulaNumber,
            tuple(params),
            requiresCashFlows,
            requiresCashFlows2,
            requiresCashFlows3,
            requiresPeriods,
            defaultCashFlows,
            defaultCashFlows2,
            defaultCashFlows3,
        )
