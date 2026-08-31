"""func.ws.formula — Ninja routers (WS owns routes)."""
from __future__ import annotations

from dataclasses import asdict, is_dataclass
from decimal import Decimal
from typing import Any

from ninja import Router, Schema
from ninja.errors import HttpError

from application.web.fixtures import fixtureData
from func.app.formula.formula_calculation_app_service import FormulaCalculationAppService
from func.app.formula.formula_path_dto import FormulaPathDto
from func.dom.formula import CorporateFinanceFormulaService, getService
from func.dom.formula import catalog as formulaCatalog

router = Router(tags=["formulas"])
compat_router = Router(tags=["formulas-compat"])

formula_service: CorporateFinanceFormulaService = getService()
_calc_app = FormulaCalculationAppService()


def _jsonable(obj: Any) -> Any:
    """Serialize app DTOs (dataclass / Decimal / tuple) for Ninja JSON."""
    if obj is None or isinstance(obj, (str, int, float, bool)):
        return obj
    if isinstance(obj, Decimal):
        return float(obj)
    if is_dataclass(obj) and not isinstance(obj, type):
        return {k: _jsonable(v) for k, v in asdict(obj).items()}
    if isinstance(obj, (list, tuple)):
        return [_jsonable(x) for x in obj]
    if isinstance(obj, dict):
        return {str(k): _jsonable(v) for k, v in obj.items()}
    return obj


class GordonIn(Schema):
    dividend1: float
    requiredReturn: float
    growth: float


class NpvIn(Schema):
    rate: float
    cashFlows: list[float]


class BsIn(Schema):
    spot: float
    strike: float
    riskFreeRate: float
    timeToMaturity: float
    volatility: float
    dividendYield: float | None = 0.0


class VarIn(Schema):
    portfolioValue: float
    meanReturn: float
    stdDev: float
    zScore: float


class MillerIn(Schema):
    transactionCost: float
    cashFlowVariance: float
    opportunityCost: float


class EvalIn(Schema):
    formulaNumber: int | None = None
    params: dict[str, Any] = {}
    cashFlows: list[float] | None = None
    rate: float | None = None


def _svc() -> CorporateFinanceFormulaService:
    return getService()


def _numResult(value: float) -> Any:
    return value


def _mount(r: Router) -> None:
    @r.post("/catalog")
    def catalog(request, body: dict = None):  # type: ignore[assignment]
        base = formulaCatalog()
        metrics = fixtureData("form-metric-catalog") or base.get("metrics") or {}
        return {**base, "metrics": metrics}

    @r.post("/evaluate")
    def evaluate(request, body: EvalIn):
        payload: dict[str, Any] = {
            "formulaNumber": body.formulaNumber,
            "params": body.params or {},
            "cashFlows": body.cashFlows,
        }
        if body.rate is not None:
            payload["rate"] = body.rate
        try:
            return _svc().evaluate(payload)
        except Exception as ex:
            raise HttpError(400, {"code": "FORMULA_ERROR", "message": str(ex)}) from ex

    @r.post("/evaluate/phases")
    def evaluatePhases(request, body: dict = None):  # type: ignore[assignment]
        return _jsonable(_calc_app.evaluatePhases())

    @r.post("/evaluate/specs")
    def evaluateSpecs(request, phase: int = 1):
        """UI calculator loads param schemas per phase (#1–510). Query: ?phase=2"""
        try:
            return _jsonable(_calc_app.evaluateSpecs(int(phase)))
        except Exception as ex:
            raise HttpError(400, {"code": "FORMULA_SPECS_ERROR", "message": str(ex)}) from ex

    @r.post("/path/list")
    def pathList(request, body: dict = None):  # type: ignore[assignment]
        return _jsonable(_calc_app.pathList())

    @r.post("/path/tree")
    def pathTree(request, body: dict = None):  # type: ignore[assignment]
        payload = body if isinstance(body, dict) else {}
        try:
            return _jsonable(
                _calc_app.pathTree(
                    FormulaPathDto.TreeRequest(
                        pathId=payload.get("pathId"),
                        formulaNumber=payload.get("formulaNumber"),
                    )
                )
            )
        except ValueError as ex:
            raise HttpError(400, {"code": "FORMULA_PATH_ERROR", "message": str(ex)}) from ex

    @r.post("/path/taxonomy")
    def pathTaxonomy(request, body: dict = None):  # type: ignore[assignment]
        return _jsonable(_calc_app.pathTaxonomy())

    @r.post("/path/scenarios")
    def pathScenarios(request, body: dict = None):  # type: ignore[assignment]
        return _jsonable(_calc_app.pathScenarios())

    @r.post("/gordon-growth")
    def gordon(request, body: GordonIn):
        try:
            return _numResult(_svc().gordonGrowth(body.dividend1, body.requiredReturn, body.growth))
        except ValueError as ex:
            raise HttpError(400, {"code": "FORMULA_ERROR", "message": str(ex)}) from ex

    @r.post("/npv")
    def npvEp(request, body: NpvIn):
        return _numResult(_svc().npv(body.rate, body.cashFlows))

    @r.post("/black-scholes-call")
    def bsm(request, body: BsIn):
        return _numResult(
            _svc().blackScholesCall(
                body.spot,
                body.strike,
                body.riskFreeRate,
                body.timeToMaturity,
                body.volatility,
                body.dividendYield or 0.0,
            )
        )

    @r.post("/dollar-var")
    def dvar(request, body: VarIn):
        return _numResult(
            _svc().dollarVar(body.portfolioValue, body.meanReturn, body.stdDev, body.zScore)
        )

    @r.post("/miller-orr-spread")
    def miller(request, body: MillerIn):
        return _numResult(
            _svc().millerOrrSpread(body.transactionCost, body.cashFlowVariance, body.opportunityCost)
        )

    @r.post("/capital-structure/debt-scenarios")
    def debtScenarios(request, body: dict = None):  # type: ignore[assignment]
        levels = (body or {}).get("targetDebtLevels") or [0.2, 0.3, 0.4]
        base = float((body or {}).get("baselineDebt") or 0.3)
        return [
            {
                "targetDebt": d,
                "wacc": 0.09 + abs(d - base) * 0.05,
                "firmValue": 1000 * (1 - abs(d - base)),
                "label": f"D={d}",
            }
            for d in levels
        ]

    @r.post("/capital-structure/min-wacc")
    def minWacc(request, body: dict = None):  # type: ignore[assignment]
        scenarios = debtScenarios(request, body)  # type: ignore[arg-type]
        return min(scenarios, key=lambda s: s["wacc"])

    @r.post("/scenario/apv-debt-scenarios")
    def apvDebt(request, body: dict = None):  # type: ignore[assignment]
        levels = (body or {}).get("targetDebtLevels") or [0.2, 0.3, 0.4]
        return [{"targetDebt": d, "apv": 900 + d * 100, "label": f"APV@{d}"} for d in levels]

    @r.post("/scenario/max-apv")
    def maxApv(request, body: dict = None):  # type: ignore[assignment]
        rows = apvDebt(request, body)  # type: ignore[arg-type]
        return max(rows, key=lambda s: s["apv"])

    @r.post("/scenario/rebalance-tangency")
    def rebalance(request, body: dict = None):  # type: ignore[assignment]
        return {"weight1": 0.2692, "weight2": 0.7308, "sharpe": 0.85}

    @r.post("/scenario/integrated")
    def integrated(request, body: dict = None):  # type: ignore[assignment]
        return {
            "wacc": 0.1115,
            "apv": 1050.0,
            "tangency": {"weight1": 0.27, "weight2": 0.73},
            "npv": 42.5,
        }


_mount(router)
_mount(compat_router)

__all__ = ["compat_router", "formula_service", "getService", "router"]
