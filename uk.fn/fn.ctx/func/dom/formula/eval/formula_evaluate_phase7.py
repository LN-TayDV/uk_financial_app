"""FormulaEvaluatePhase7 — CBM_VALUATION_MODEL (#520-521).

Additive extension of the #1-519 dispatch engine (Architecture Contract point 2: one Formula
Registry, CBM valuation as a category). Phases 1-6 are untouched by this file. Learned from
studying the CBM Excel valuation model's build-up discount rate and cap-table dilution algorithms
(docs/research/system_audit/T033_PHASE_A_CBM_EXCEL_MODEL.md) and promoted here as reusable,
canonical formulas for cbm/101/a's live pilot engine to call.
"""
from __future__ import annotations

from decimal import Decimal
from typing import List, Mapping

from func.dom.formula.cbm.cbm_valuation_formulas import CbmValuationFormulas
from func.dom.formula.eval.formula_eval_param_spec import FormulaEvalParamSpec
from func.dom.formula.eval.formula_eval_spec import FormulaEvalSpec
from func.dom.formula.eval.formula_evaluate_params import FormulaEvaluateParams
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_evaluate_response import FormulaEvaluateResponse
from func.dom.formula.eval.formula_ui_phase import FormulaUiPhase
from func.dom.formula.formula_catalog import FormulaCatalog
from func.dom.formula.formula_errors import FormulaErrors

p = FormulaEvaluateParams.p
requireFlows = FormulaEvaluateParams.requireFlows

PHASE7_START = 520
PHASE7_END = 521


class FormulaEvaluatePhase7:
    @staticmethod
    def supports(formulaNumber: int) -> bool:
        return PHASE7_START <= formulaNumber <= PHASE7_END

    @staticmethod
    def evaluate(req: FormulaEvaluateRequest) -> FormulaEvaluateResponse:
        n = req.formulaNumber
        FormulaCatalog.validateNumber(n)
        if not FormulaEvaluatePhase7.supports(n):
            return FormulaEvaluateResponse.unsupported(n, FormulaUiPhase.P7.id())
        params = req.params
        result = FormulaEvaluatePhase7._dispatch(n, req, params)
        return FormulaEvaluateResponse.ok(n, FormulaUiPhase.P7.id(), result)

    @staticmethod
    def _dispatch(n: int, req: FormulaEvaluateRequest, params: Mapping[str, Decimal]) -> Decimal:
        match n:
            case 520:
                return CbmValuationFormulas.buildUpDiscountRate(requireFlows(req.cashFlows))
            case 521:
                return CbmValuationFormulas.capTableSharesIssued(
                    p(params, "existingShares"), p(params, "newInvestorOwnershipPct")
                )
            case _:
                raise FormulaErrors.unsupportedInPhase(FormulaUiPhase.P7.id(), n)

    @staticmethod
    def specs() -> List[FormulaEvalSpec]:
        return [
            FormulaEvalSpec.withFlowDefaults(
                520, [], True, False, False, False,
                "0.045,0.055,0.03,0.02", "", "",
            ),
            FormulaEvalSpec.of(
                521,
                [
                    FormulaEvalParamSpec.of("existingShares", "Số cổ phần hiện hữu", "1000000"),
                    FormulaEvalParamSpec.of(
                        "newInvestorOwnershipPct", "Tỷ lệ sở hữu mục tiêu nhà đầu tư mới", "0.2"
                    ),
                ],
                False, False, False, False,
            ),
        ]
