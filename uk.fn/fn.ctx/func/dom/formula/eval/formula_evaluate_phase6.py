"""FormulaEvaluatePhase6 — STATISTICAL_DIAGNOSTICS (#511-519).

Additive extension of the #1-510 dispatch engine (Architecture Contract point 2: one Formula
Registry, diagnostics as a category). Phases 1-5 are untouched by this file.
"""
from __future__ import annotations

from decimal import Decimal
from typing import List, Mapping

from func.dom.formula.eval.formula_eval_param_spec import FormulaEvalParamSpec
from func.dom.formula.eval.formula_eval_spec import FormulaEvalSpec
from func.dom.formula.eval.formula_evaluate_params import FormulaEvaluateParams
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_evaluate_response import FormulaEvaluateResponse
from func.dom.formula.eval.formula_ui_phase import FormulaUiPhase
from func.dom.formula.formula_catalog import FormulaCatalog
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.statdiag.statistical_diagnostics_formulas import StatisticalDiagnosticsFormulas

p = FormulaEvaluateParams.p
optional = FormulaEvaluateParams.optional
requireFlows = FormulaEvaluateParams.requireFlows

PHASE6_START = 511
PHASE6_END = 519


class FormulaEvaluatePhase6:
    @staticmethod
    def supports(formulaNumber: int) -> bool:
        return PHASE6_START <= formulaNumber <= PHASE6_END

    @staticmethod
    def evaluate(req: FormulaEvaluateRequest) -> FormulaEvaluateResponse:
        n = req.formulaNumber
        FormulaCatalog.validateNumber(n)
        if not FormulaEvaluatePhase6.supports(n):
            return FormulaEvaluateResponse.unsupported(n, FormulaUiPhase.P6.id())
        params = req.params
        result = FormulaEvaluatePhase6._dispatch(n, req, params)
        return FormulaEvaluateResponse.ok(n, FormulaUiPhase.P6.id(), result)

    @staticmethod
    def _dispatch(n: int, req: FormulaEvaluateRequest, params: Mapping[str, Decimal]) -> Decimal:
        match n:
            case 511:
                return StatisticalDiagnosticsFormulas.rSquared(p(params, "rss"), p(params, "tss"))
            case 512:
                return StatisticalDiagnosticsFormulas.adjustedRSquared(
                    p(params, "rSquaredValue"), p(params, "n"), p(params, "k")
                )
            case 513:
                return StatisticalDiagnosticsFormulas.tStatistic(
                    p(params, "coefficient"),
                    p(params, "standardError"),
                    optional(params, "hypothesizedValue", Decimal(0)),
                )
            case 514:
                return StatisticalDiagnosticsFormulas.fStatistic(
                    p(params, "rSquaredValue"), p(params, "n"), p(params, "k")
                )
            case 515:
                return StatisticalDiagnosticsFormulas.durbinWatson(requireFlows(req.cashFlows))
            case 516:
                return StatisticalDiagnosticsFormulas.jarqueBera(requireFlows(req.cashFlows))
            case 517:
                return StatisticalDiagnosticsFormulas.akaikeInformationCriterion(
                    p(params, "rss"), p(params, "n"), p(params, "k")
                )
            case 518:
                return StatisticalDiagnosticsFormulas.bayesianInformationCriterion(
                    p(params, "rss"), p(params, "n"), p(params, "k")
                )
            case 519:
                lags = optional(params, "lags", Decimal(-1))
                return StatisticalDiagnosticsFormulas.augmentedDickeyFullerStatistic(
                    requireFlows(req.cashFlows), lags
                )
            case _:
                raise FormulaErrors.unsupportedInPhase(FormulaUiPhase.P6.id(), n)

    @staticmethod
    def specs() -> List[FormulaEvalSpec]:
        return [
            FormulaEvalSpec.of(511, [FormulaEvalParamSpec.of("rss", "RSS (tổng bình phương phần dư)", "10"),
                                     FormulaEvalParamSpec.of("tss", "TSS (tổng bình phương toàn phần)", "50")],
                               False, False, False, False),
            FormulaEvalSpec.of(512, [FormulaEvalParamSpec.of("rSquaredValue", "R2", "0.8"),
                                     FormulaEvalParamSpec.of("n", "Số quan sát (n)", "20"),
                                     FormulaEvalParamSpec.of("k", "Số tham số (k, gồm hằng số)", "3")],
                               False, False, False, False),
            FormulaEvalSpec.of(513, [FormulaEvalParamSpec.of("coefficient", "Hệ số ước lượng", "0.5"),
                                     FormulaEvalParamSpec.of("standardError", "Sai số chuẩn", "0.1"),
                                     FormulaEvalParamSpec.of("hypothesizedValue", "Giá trị giả thuyết (mặc định 0)",
                                                             "0")],
                               False, False, False, False),
            FormulaEvalSpec.of(514, [FormulaEvalParamSpec.of("rSquaredValue", "R2", "0.8"),
                                     FormulaEvalParamSpec.of("n", "Số quan sát (n)", "20"),
                                     FormulaEvalParamSpec.of("k", "Số biến độc lập (k, không gồm hằng số)", "2")],
                               False, False, False, False),
            FormulaEvalSpec.withFlowDefaults(515, [], True, False, False, False,
                                             "1.2,-0.3,0.5,-0.8,0.2", "", ""),
            FormulaEvalSpec.withFlowDefaults(516, [], True, False, False, False,
                                             "1.2,-0.3,0.5,-0.8,0.2", "", ""),
            FormulaEvalSpec.of(517, [FormulaEvalParamSpec.of("rss", "RSS", "10"),
                                     FormulaEvalParamSpec.of("n", "Số quan sát (n)", "20"),
                                     FormulaEvalParamSpec.of("k", "Số tham số (k)", "3")],
                               False, False, False, False),
            FormulaEvalSpec.of(518, [FormulaEvalParamSpec.of("rss", "RSS", "10"),
                                     FormulaEvalParamSpec.of("n", "Số quan sát (n)", "20"),
                                     FormulaEvalParamSpec.of("k", "Số tham số (k)", "3")],
                               False, False, False, False),
            FormulaEvalSpec.withFlowDefaults(519,
                                             [FormulaEvalParamSpec.of("lags", "Số trễ (để trống = tự động)", "-1")],
                                             True, False, False, False,
                                             "10,10.5,10.3,10.8,10.6,11.0,10.9,11.3", "", ""),
        ]
