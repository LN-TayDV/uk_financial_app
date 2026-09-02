"""func.ws.formula — Ninja routers (WS owns routes)."""
from __future__ import annotations

from dataclasses import asdict, is_dataclass
from decimal import Decimal
from typing import Any

from ninja import Router, Schema
from ninja.errors import HttpError

from application.web.fixtures import fixtureData
from func.app.formula.capital_structure_scenario_dto import CapitalStructureScenarioDto
from func.app.formula.finance_scenario_dto import FinanceScenarioDto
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


class CapitalInputIn(Schema):
    """Mirrors CapitalStructureScenarioDto.ScenarioInputRequest exactly (T-003)."""
    ebit: float
    firmValue: float
    sharesOutstanding: float
    sharePrice: float | None = None
    costOfDebt: float
    taxRate: float
    preferredDividends: float | None = 0
    riskFreeRate: float
    unleveredBeta: float
    marketReturn: float
    ebitda: float | None = None


class ApvOverlayIn(Schema):
    unleveredFreeCashFlows: list[float]
    unleveredCostOfCapital: float
    shieldAndDistressDiscountRate: float
    directDistressCostFraction: float
    indirectDistressCostPv: float


class PortfolioInputIn(Schema):
    currentWeights: list[float]
    expectedReturns: list[float]
    covarianceMatrix: list[list[float]]
    assetStdDevs: list[float]
    assetBetas: list[float]
    riskFreeRate: float
    portfolioValue: float
    zScoreForVar: float = 1.645


class DebtScenariosIn(Schema):
    input: CapitalInputIn
    baselineDebt: float
    targetDebtLevels: list[float]


class ApvDebtScenariosIn(Schema):
    input: CapitalInputIn
    baselineDebt: float
    targetDebtLevels: list[float]
    apvOverlay: ApvOverlayIn


class IntegratedIn(Schema):
    capitalInput: CapitalInputIn
    baselineDebt: float
    targetDebtLevels: list[float]
    apvOverlay: ApvOverlayIn
    portfolioInput: PortfolioInputIn


class EvalIn(Schema):
    formulaNumber: int | None = None
    params: dict[str, Any] = {}
    cashFlows: list[float] | None = None
    rate: float | None = None


def _svc() -> CorporateFinanceFormulaService:
    return getService()


def _numResult(value: float) -> Any:
    return value


def _d(x: float | None) -> Decimal | None:
    """float -> Decimal via str() to avoid binary-float artifacts (T-003)."""
    return None if x is None else Decimal(str(x))


def _decimals(xs: list[float]) -> list[Decimal]:
    return [Decimal(str(x)) for x in xs]


def _toCapitalInput(body: CapitalInputIn) -> CapitalStructureScenarioDto.ScenarioInput:
    request = CapitalStructureScenarioDto.ScenarioInputRequest(
        ebit=_d(body.ebit),
        firmValue=_d(body.firmValue),
        sharesOutstanding=_d(body.sharesOutstanding),
        sharePrice=_d(body.sharePrice),
        costOfDebt=_d(body.costOfDebt),
        taxRate=_d(body.taxRate),
        preferredDividends=_d(body.preferredDividends),
        riskFreeRate=_d(body.riskFreeRate),
        unleveredBeta=_d(body.unleveredBeta),
        marketReturn=_d(body.marketReturn),
        ebitda=_d(body.ebitda),
    )
    return CapitalStructureScenarioDto.toInput(request)


def _toApvOverlay(body: ApvOverlayIn) -> FinanceScenarioDto.ApvOverlayRequest:
    return FinanceScenarioDto.ApvOverlayRequest(
        unleveredFreeCashFlows=_decimals(body.unleveredFreeCashFlows),
        unleveredCostOfCapital=_d(body.unleveredCostOfCapital),
        shieldAndDistressDiscountRate=_d(body.shieldAndDistressDiscountRate),
        directDistressCostFraction=_d(body.directDistressCostFraction),
        indirectDistressCostPv=_d(body.indirectDistressCostPv),
    )


def _toPortfolioInput(body: PortfolioInputIn) -> FinanceScenarioDto.PortfolioInputRequest:
    return FinanceScenarioDto.PortfolioInputRequest(
        currentWeights=_decimals(body.currentWeights),
        expectedReturns=_decimals(body.expectedReturns),
        covarianceMatrix=[_decimals(row) for row in body.covarianceMatrix],
        assetStdDevs=_decimals(body.assetStdDevs),
        assetBetas=_decimals(body.assetBetas),
        riskFreeRate=_d(body.riskFreeRate),
        portfolioValue=_d(body.portfolioValue),
        zScoreForVar=_d(body.zScoreForVar),
    )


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

    # T-003 (docs/research/system_audit/09_ANALYTICS_ENGINE_AUDIT.md §2,
    # docs/research/system_audit/FINAL_IMPLEMENTATION_ORDER.md): these 6 routes previously
    # returned hardcoded constants regardless of input, despite the real engines they're named
    # after already existing and being reachable via the generic /evaluate endpoint. FUNC001A's
    # useFinanceFormulaCalculator.ts composable is a real, live caller (confirmed via Gate 1 grep
    # before this fix) and already sends the full real request shape — only the backend was fake.
    @r.post("/capital-structure/debt-scenarios")
    def debtScenarios(request, body: DebtScenariosIn):
        try:
            input_ = _toCapitalInput(body.input)
            results = _calc_app.debtCapitalScenarios(
                input_, _d(body.baselineDebt), _decimals(body.targetDebtLevels)
            )
            return _jsonable(results)
        except Exception as ex:
            raise HttpError(400, {"code": "FORMULA_ERROR", "message": str(ex)}) from ex

    @r.post("/capital-structure/min-wacc")
    def minWacc(request, body: DebtScenariosIn):
        try:
            input_ = _toCapitalInput(body.input)
            result = _calc_app.findMinimumWaccScenario(
                input_, _d(body.baselineDebt), _decimals(body.targetDebtLevels)
            )
            return _jsonable(result)
        except Exception as ex:
            raise HttpError(400, {"code": "FORMULA_ERROR", "message": str(ex)}) from ex

    @r.post("/scenario/apv-debt-scenarios")
    def apvDebt(request, body: ApvDebtScenariosIn):
        try:
            input_ = _toCapitalInput(body.input)
            overlay = _toApvOverlay(body.apvOverlay)
            results = _calc_app.apvDebtCapitalScenarios(
                input_, _d(body.baselineDebt), _decimals(body.targetDebtLevels), overlay
            )
            return _jsonable(results)
        except Exception as ex:
            raise HttpError(400, {"code": "FORMULA_ERROR", "message": str(ex)}) from ex

    @r.post("/scenario/max-apv")
    def maxApv(request, body: ApvDebtScenariosIn):
        try:
            input_ = _toCapitalInput(body.input)
            overlay = _toApvOverlay(body.apvOverlay)
            result = _calc_app.findMaximumApvScenario(
                input_, _d(body.baselineDebt), _decimals(body.targetDebtLevels), overlay
            )
            return _jsonable(result)
        except Exception as ex:
            raise HttpError(400, {"code": "FORMULA_ERROR", "message": str(ex)}) from ex

    @r.post("/scenario/rebalance-tangency")
    def rebalance(request, body: PortfolioInputIn):
        try:
            portfolio = _toPortfolioInput(body)
            result = _calc_app.rebalanceToTangency(portfolio)
            return _jsonable(result)
        except Exception as ex:
            raise HttpError(400, {"code": "FORMULA_ERROR", "message": str(ex)}) from ex

    @r.post("/scenario/integrated")
    def integrated(request, body: IntegratedIn):
        try:
            request_dto = FinanceScenarioDto.IntegratedAnalysisRequest(
                capitalInput=CapitalStructureScenarioDto.ScenarioInputRequest(
                    ebit=_d(body.capitalInput.ebit),
                    firmValue=_d(body.capitalInput.firmValue),
                    sharesOutstanding=_d(body.capitalInput.sharesOutstanding),
                    sharePrice=_d(body.capitalInput.sharePrice),
                    costOfDebt=_d(body.capitalInput.costOfDebt),
                    taxRate=_d(body.capitalInput.taxRate),
                    preferredDividends=_d(body.capitalInput.preferredDividends),
                    riskFreeRate=_d(body.capitalInput.riskFreeRate),
                    unleveredBeta=_d(body.capitalInput.unleveredBeta),
                    marketReturn=_d(body.capitalInput.marketReturn),
                    ebitda=_d(body.capitalInput.ebitda),
                ),
                baselineDebt=_d(body.baselineDebt),
                targetDebtLevels=_decimals(body.targetDebtLevels),
                apvOverlay=_toApvOverlay(body.apvOverlay),
                portfolioInput=_toPortfolioInput(body.portfolioInput),
            )
            result = _calc_app.integratedAnalysis(request_dto)
            return _jsonable(result)
        except Exception as ex:
            raise HttpError(400, {"code": "FORMULA_ERROR", "message": str(ex)}) from ex


_mount(router)
_mount(compat_router)

__all__ = ["compat_router", "formula_service", "getService", "router"]
