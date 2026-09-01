"""func.ws.econometrics — Ninja router for func/002/a (Econometric Model Workbench).

Two routers, same shape as func.ws.formula (router = /api/v1/econometrics, compat_router =
/nts.uk.fn.web/webapi/ctx/func/econometrics) — the frontend's `ajax()` helper only knows how to
build URLs under the nts.uk.fn.web/webapi/ prefix (see vue-ui/src/request/locator.ts), so the
compat_router is what func/002/a's frontend actually calls; /api/v1/econometrics is kept for
parity with every other bounded context and for direct/API-doc use.

Endpoints:
  GET  /registry               -> full Model Registry (registry_status read live, per Architecture
                                   Contract point 3 — the UI must never hard-code availability)
  POST /eligibility             -> 7-dimension eligibility check (Architecture Contract point 4)
  POST /estimate                 -> Model Estimate primitive (Architecture Contract point 1) — runs
                                   only ENABLED/CONDITIONALLY_ENABLED models with an attached engine;
                                   everything else is rejected with the registry's own reason, never
                                   mocked (Architecture Contract point 9)
  GET  /runs, GET /runs/{id}    -> Model Run Record audit trail
  POST /quantify                 -> Quantification: Model Run Output -> Formula Evaluate -> Result
                                   (Architecture Contract point 1's composition diagram, implemented
                                   literally — calls the SAME Formula Evaluate engine, not a new one)
"""
from __future__ import annotations

from dataclasses import asdict
from decimal import Decimal
from typing import Any

from ninja import Router, Schema
from ninja.errors import HttpError

from func.dom.econometrics.eligibility import EligibilityResult, SeriesMeta, checkEligibility
from func.dom.econometrics.engines.adf_engine import AdfEngineError, estimateAdf
from func.dom.econometrics.engines.nls_engine import NlsEngineError, estimateNls
from func.dom.econometrics.engines.ols_engine import OlsEngineError, estimateOls
from func.dom.econometrics.model_registry import MODEL_REGISTRY, RegistryStatus, getModel
from func.dom.econometrics.model_run_store import (
    FORMULA_CATALOG_VERSION,
    MODEL_REGISTRY_VERSION,
    ModelRunRecord,
    QuantificationRecord,
    getRunStore,
    newQuantificationId,
    newRunId,
    nowIso,
)

router = Router(tags=["econometrics"])
compat_router = Router(tags=["econometrics-compat"])


def _jsonable(obj: Any) -> Any:
    if obj is None or isinstance(obj, (str, int, float, bool)):
        return obj
    if isinstance(obj, RegistryStatus):
        return obj.value
    if hasattr(obj, "value") and hasattr(obj, "name") and not isinstance(obj, (list, dict, tuple)):
        try:
            return obj.value
        except Exception:
            pass
    if hasattr(obj, "__dataclass_fields__"):
        return {k: _jsonable(v) for k, v in asdict(obj).items()}
    if isinstance(obj, (list, tuple)):
        return [_jsonable(x) for x in obj]
    if isinstance(obj, dict):
        return {str(k): _jsonable(v) for k, v in obj.items()}
    return obj


class SeriesIn(Schema):
    name: str
    values: list[float]
    frequency: str = "quarterly"
    isReturnSeries: bool = False
    hasGaps: bool = False
    qualityFlag: str = "uncertified"


def _toSeriesMeta(s: SeriesIn) -> SeriesMeta:
    return SeriesMeta(
        name=s.name,
        n=len(s.values),
        frequency=s.frequency,
        is_return_series=s.isReturnSeries,
        has_gaps=s.hasGaps,
        quality_flag=s.qualityFlag,
    )


class EligibilityIn(Schema):
    modelId: str
    series: list[SeriesIn]
    logRequested: bool = False


class EstimateIn(Schema):
    modelId: str
    dependent: SeriesIn
    independents: list[SeriesIn] = []
    form: str | None = None  # NLS only: "power" | "exponential" | "logarithmic"
    lags: int | None = None  # ADF only
    estimatedBy: str = "user"


class QuantifyIn(Schema):
    questionVi: str
    runId: str
    outputField: str
    formulaNumber: int
    formulaParams: dict[str, float] = {}
    targetParamKey: str
    certifiedBy: str = "user"


def _runEligibility(body: EligibilityIn) -> tuple[Any, EligibilityResult]:
    model = getModel(body.modelId)
    if model is None:
        raise HttpError(404, {"code": "MODEL_NOT_FOUND", "message": f"Không tìm thấy model {body.modelId}."})
    series = [_toSeriesMeta(s) for s in body.series]
    raw_values = [s.values for s in body.series]
    result = checkEligibility(model, series, log_requested=body.logRequested, raw_values=raw_values)
    return model, result


_ENGINE_BY_MODEL = {"FE-M-001": "ols_multivariate_v1", "FE-M-002": "nls_fixed_form_v1", "FE-M-007": "adf_test_v1"}


def _reliabilityLabel(eligibility_result: EligibilityResult) -> str:
    if eligibility_result.has_warnings:
        return "Low-confidence"
    return "Reliable"


def _mount(r: Router) -> None:
    @r.post("/registry")
    def listRegistry(request):
        return [_jsonable(m) for m in MODEL_REGISTRY.values()]

    @r.post("/registry/{model_id}")
    def getRegistryEntry(request, model_id: str):
        m = getModel(model_id)
        if m is None:
            raise HttpError(404, {"code": "MODEL_NOT_FOUND", "message": f"Không tìm thấy model {model_id}."})
        return _jsonable(m)

    @r.post("/eligibility")
    def eligibility(request, body: EligibilityIn):
        _model, result = _runEligibility(body)
        return _jsonable(result)

    @r.post("/estimate")
    def estimate(request, body: EstimateIn):
        elig_in = EligibilityIn(modelId=body.modelId, series=[body.dependent, *body.independents], logRequested=False)
        model, elig = _runEligibility(elig_in)

        if model.registry_status is RegistryStatus.REGISTRY_ONLY:
            raise HttpError(
                400,
                {
                    "code": "MODEL_REGISTRY_ONLY",
                    "message": model.ineligibility_reason_vi or "Model đang ở trạng thái REGISTRY_ONLY — chưa được phép chạy.",
                },
            )
        if elig.hard_blocked:
            raise HttpError(
                400,
                {
                    "code": "ELIGIBILITY_HARD_BLOCK",
                    "message": "Dữ liệu không đáp ứng điều kiện bắt buộc để chạy model.",
                    "eligibility": _jsonable(elig),
                },
            )

        engine_id = _ENGINE_BY_MODEL.get(body.modelId)
        if engine_id is None:
            raise HttpError(
                400,
                {
                    "code": "MODEL_ENGINE_NOT_IMPLEMENTED",
                    "message": f"Model {body.modelId} chưa có Engine triển khai ở Phase A. Không giả lập kết quả.",
                },
            )

        warnings = [f"{d.dimension}: {d.reason_vi}" for d in elig.dimensions if d.severity.value == "SOFT_WARN"]
        reliability = _reliabilityLabel(elig)
        coefficients: list[dict[str, Any]] = []
        diagnostics: dict[str, Any] = {}
        forecast: dict[str, Any] | None = None
        estimation_method = ""
        config: dict[str, Any] = {"form": body.form, "lags": body.lags}

        try:
            if body.modelId == "FE-M-001":
                x_named = {s.name: s.values for s in body.independents}
                result = estimateOls(body.dependent.values, x_named)
                estimation_method = "OLS closed-form (X'X)^-1 X'Y"
                coefficients = [
                    {"name": c.name, "estimate": c.estimate, "standardError": c.std_error, "tStat": c.t_stat,
                     "pValue": c.p_value}
                    for c in result.coefficients
                ]
                diagnostics = {
                    "n": result.n,
                    "k": result.k,
                    "rSquared": result.r_squared,
                    "adjRSquared": result.adj_r_squared,
                    "fStat": result.f_stat,
                    "fPvalue": result.f_pvalue,
                    "durbinWatson": result.durbin_watson,
                    "jarqueBeraStat": result.jarque_bera_stat,
                    "jarqueBeraPvalue": result.jarque_bera_pvalue,
                    "aic": result.aic,
                    "bic": result.bic,
                    "fitted": list(result.fitted),
                    "residuals": list(result.residuals),
                }
                if result.jarque_bera_pvalue < 0.01 or not (1.0 <= result.durbin_watson <= 3.0):
                    reliability = "Low-confidence"
                    warnings.append(
                        "post_estimation: chẩn đoán phần dư (Jarque-Bera hoặc Durbin-Watson) cho thấy dấu hiệu vi phạm giả định OLS.")
            elif body.modelId == "FE-M-002":
                if not body.independents:
                    raise HttpError(400, {"code": "NLS_MISSING_X",
                                          "message": "NLS yêu cầu 1 biến độc lập (independents[0])."})
                if not body.form:
                    raise HttpError(400, {"code": "NLS_MISSING_FORM", "message": "NLS yêu cầu chọn dạng hàm (form)."})
                result = estimateNls(body.dependent.values, body.independents[0].values, body.form)
                estimation_method = f"NLS (scipy.optimize.curve_fit, dạng hàm={body.form})"
                coefficients = [{"name": name, "estimate": val, "standardError": None, "tStat": None, "pValue": None}
                                for name, val in result.parameters]
                diagnostics = {
                    "rSquared": result.r_squared,
                    "durbinWatson": result.durbin_watson,
                    "fitted": list(result.fitted),
                    "residuals": list(result.residuals),
                }
            elif body.modelId == "FE-M-007":
                adf = estimateAdf(body.dependent.values, lags=body.lags)
                estimation_method = "ADF regression (OLS trên phương trình sai phân)"
                coefficients = [
                    {"name": "adf_statistic", "estimate": adf.statistic, "standardError": None, "tStat": None,
                     "pValue": None}]
                diagnostics = {
                    "lagsUsed": adf.lags_used,
                    "nUsed": adf.n_used,
                    "criticalValues": adf.critical_values,
                    "verdict": adf.verdict_vi,
                }
            else:  # pragma: no cover - guarded by _ENGINE_BY_MODEL above
                raise HttpError(400, {"code": "MODEL_ENGINE_NOT_IMPLEMENTED", "message": "Engine chưa triển khai."})
        except (OlsEngineError, NlsEngineError, AdfEngineError) as ex:
            raise HttpError(400, {"code": "ESTIMATION_ERROR", "message": str(ex)}) from ex

        record = ModelRunRecord(
            run_id=newRunId(),
            model_id=body.modelId,
            model_registry_version=MODEL_REGISTRY_VERSION,
            engine_id=engine_id,
            engine_version="1.0.0",
            timestamp=nowIso(),
            data_source_refs=tuple(
                {"name": s.name, "n": len(s.values), "frequency": s.frequency, "qualityFlag": s.qualityFlag}
                for s in [body.dependent, *body.independents]
            ),
            config=config,
            estimation_method=estimation_method,
            referenced_formula_ids=tuple(
                {"formulaNumber": fid, "formulaVersion": FORMULA_CATALOG_VERSION} for fid in model.formula_dependencies
            ),
            estimated_by=body.estimatedBy,
            coefficients=tuple(coefficients),
            diagnostic_results=diagnostics,
            warnings=tuple(warnings),
            forecast=forecast,
            reliability_label=reliability,
            status="COMPLETED",
        )
        getRunStore().appendRun(record)
        return _jsonable(record)

    @r.post("/runs")
    def listRuns(request, modelId: str | None = None):
        return [_jsonable(x) for x in getRunStore().listRuns(modelId)]

    @r.post("/runs/{run_id}")
    def getRun(request, run_id: str):
        run = getRunStore().getRun(run_id)
        if run is None:
            raise HttpError(404, {"code": "RUN_NOT_FOUND", "message": f"Không tìm thấy run {run_id}."})
        return _jsonable(run)

    @r.post("/quantify")
    def quantify(request, body: QuantifyIn):
        from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
        from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest

        run = getRunStore().getRun(body.runId)
        if run is None:
            raise HttpError(404, {"code": "RUN_NOT_FOUND", "message": f"Không tìm thấy run {body.runId}."})

        output_value: float | None = None
        for c in run.coefficients:
            if c.get("name") == body.outputField:
                output_value = c.get("estimate")
                break
        if output_value is None and isinstance(run.diagnostic_results, dict):
            output_value = run.diagnostic_results.get(body.outputField)
        if output_value is None:
            raise HttpError(400, {"code": "OUTPUT_FIELD_NOT_FOUND",
                                  "message": f'Không tìm thấy trường output "{body.outputField}" trong run {body.runId}.'})

        params = {str(k): Decimal(str(v)) for k, v in body.formulaParams.items()}
        params[body.targetParamKey] = Decimal(str(output_value))
        req = FormulaEvaluateRequest(formulaNumber=body.formulaNumber, params=params)
        try:
            resp = FormulaEvaluateEngine.evaluate(req)
        except Exception as ex:
            raise HttpError(400, {"code": "QUANTIFY_FORMULA_ERROR", "message": str(ex)}) from ex
        if not resp.supported or resp.result is None:
            raise HttpError(400, {"code": "QUANTIFY_FORMULA_UNSUPPORTED",
                                  "message": resp.message or "Công thức không hỗ trợ."})

        record = QuantificationRecord(
            quantification_id=newQuantificationId(),
            question_vi=body.questionVi,
            steps=(
                {"type": "model_estimate", "runId": run.run_id, "modelId": run.model_id,
                 "outputField": body.outputField, "value": output_value},
                {"type": "formula_evaluate", "formulaNumber": body.formulaNumber,
                 "params": {k: float(v) for k, v in params.items()}, "result": float(resp.result)},
            ),
            result=float(resp.result),
            reliability_label=run.reliability_label,
            timestamp=nowIso(),
            certified_by=body.certifiedBy,
        )
        getRunStore().appendQuantification(record)
        return _jsonable(record)

    @r.post("/quantifications")
    def listQuantifications(request):
        return [_jsonable(x) for x in getRunStore().listQuantifications()]


_mount(router)
_mount(compat_router)

__all__ = ["compat_router", "router"]
