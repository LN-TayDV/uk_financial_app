"""FormulaEvaluatePhase4 — Java port (auto-converted dispatch + specs)."""
from __future__ import annotations

from decimal import Decimal
from typing import List, Mapping, Sequence

from func.dom.formula.academic.academic_finance_formulas import AcademicFinanceFormulas
from func.dom.formula.eval.formula_eval_flow_defaults import FormulaEvalFlowDefaults
from func.dom.formula.eval.formula_eval_label import clean_parameter_label
from func.dom.formula.eval.formula_eval_param_spec import FormulaEvalParamSpec
from func.dom.formula.eval.formula_eval_spec import FormulaEvalSpec
from func.dom.formula.eval.formula_evaluate_params import FormulaEvaluateParams
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_evaluate_response import FormulaEvaluateResponse
from func.dom.formula.eval.formula_ui_phase import FormulaUiPhase
from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.formula_catalog import FormulaCatalog
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.models.apv_full_formulas import ApvFullFormulas
from func.dom.formula.options.trinomial_options_formulas import TrinomialOptionsFormulas
from func.dom.formula.portfolio.efficient_frontier_formulas import EfficientFrontierFormulas
from func.dom.formula.risk.factor_model_formulas import FactorModelFormulas
from func.dom.formula.risk.risk_return_formulas import RiskReturnFormulas

p = FormulaEvaluateParams.p
periods = FormulaEvaluateParams.periods
requireFlows = FormulaEvaluateParams.requireFlows
requireFlows3 = FormulaEvaluateParams.requireFlows3
optional = FormulaEvaluateParams.optional


def replicateScalar(value: Decimal, template: Sequence[Decimal]) -> list[Decimal]:
    """Repeat a scalar param to match schedule length (APV #439)."""
    return [value] * len(template)


class FormulaEvaluatePhase4:
    @staticmethod
    def supports(formulaNumber: int) -> bool:
        return formulaNumber >= 406 and formulaNumber <= 455

    @staticmethod
    def evaluate(req: FormulaEvaluateRequest) -> FormulaEvaluateResponse:
        n = req.formulaNumber
        FormulaCatalog.validateNumber(n)
        if not FormulaEvaluatePhase4.supports(n):
            return FormulaEvaluateResponse.unsupported(n, FormulaUiPhase.P4.id())
        params = req.params
        result = FormulaEvaluatePhase4._dispatch(n, req, params)
        return FormulaEvaluateResponse.ok(n, FormulaUiPhase.P4.id(), result)

    @staticmethod
    def _dispatch(n: int, req: FormulaEvaluateRequest, params: Mapping[str, Decimal]) -> Decimal:
        match n:
            case 406:
                return AcademicFinanceFormulas.logReturn(p(params, "price1"), p(params, "price0"))
            case 407:
                return AcademicFinanceFormulas.presentValueContinuousCompounding(
                    p(params, "futureValue"), p(params, "rate"), p(params, "time"))
            case 408:
                return AcademicFinanceFormulas.fisherExactRealRate(
                    p(params, "nominalRate"), p(params, "inflationRate"))
            case 409:
                return AcademicFinanceFormulas.fisherApproximateNominalRate(
                    p(params, "realRate"), p(params, "inflationRate"))
            case 410:
                return AcademicFinanceFormulas.modiglianiMillerNoTaxValue(p(params, "unleveredValue"))
            case 411:
                return AcademicFinanceFormulas.modiglianiMillerCostOfEquityNoTax(
                    p(params, "unleveredCostOfEquity"),
                    p(params, "costOfDebt"),
                    p(params, "debtToEquity"))
            case 412:
                return AcademicFinanceFormulas.famaFrenchThreeFactorReturn(
                    p(params, "riskFree"),
                    p(params, "marketRiskPremium"),
                    p(params, "smbPremium"),
                    p(params, "hmlPremium"),
                    p(params, "betaMarket"),
                    p(params, "betaSize"),
                    p(params, "betaValue"))
            case 413:
                return AcademicFinanceFormulas.binomialEuropeanCallCrr(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "volatility"),
                    p(params, "timeToMaturity"),
                    periods(params, "steps"))
            case 414:
                return AcademicFinanceFormulas.waccTargetWeights(
                    p(params, "targetWeightDebt"),
                    p(params, "costOfDebt"),
                    p(params, "taxRate"),
                    p(params, "targetWeightPreferred"),
                    p(params, "costOfPreferred"),
                    p(params, "targetWeightEquity"),
                    p(params, "costOfEquity"))
            case 415:
                returns = requireFlows(req.cashFlows)
                return AcademicFinanceFormulas.twoAssetPortfolioReturn(
                    p(params, "weight1"), returns[0], returns[1])
            case 416:
                return AcademicFinanceFormulas.immunizationAssetWeight(
                    p(params, "liabilityDuration"), p(params, "assetDuration"))
            case 417:
                return AcademicFinanceFormulas.firstBootstrapSpotRate(
                    requireFlows(req.cashFlows)
                )
            case 418:
                return AcademicFinanceFormulas.internalRateOfReturnNewton(requireFlows(req.cashFlows))
            case 419:
                return AcademicFinanceFormulas.annualizedSharpeRatio(
                    p(params, "periodicSharpe"), periods(params, "periodsPerYear"))
            case 420:
                return AcademicFinanceFormulas.covarianceFromCorrelation(
                    p(params, "correlation"), p(params, "stdDev1"), p(params, "stdDev2"))
            case 421:
                returns = requireFlows(req.cashFlows)
                return AcademicFinanceFormulas.minimumVariancePortfolioReturn(
                    p(params, "weight1"), returns[0], returns[1])
            case 422:
                return AcademicFinanceFormulas.damodaranCostOfEquityCapm(
                    p(params, "riskFree"), p(params, "beta"), p(params, "equityRiskPremium"))
            case 423:
                return AcademicFinanceFormulas.interestRateParityForwardContinuous(
                    p(params, "spot"),
                    p(params, "domesticRate"),
                    p(params, "foreignRate"),
                    p(params, "time"))
            case 424:
                return AcademicFinanceFormulas.coveredInterestArbitrageProfit(
                    p(params, "forwardRate"),
                    p(params, "spotRate"),
                    p(params, "domesticRate"),
                    p(params, "foreignRate"))
            case 425:
                return AcademicFinanceFormulas.bondPercentPriceChange(
                    p(params, "modifiedDuration"),
                    p(params, "convexity"),
                    p(params, "yieldChange"))
            case 426:
                return AcademicFinanceFormulas.tangencyPortfolioSharpe(
                    p(params, "portfolioReturn"), p(params, "riskFree"), p(params, "portfolioStdDev"))
            case 427:
                return AcademicFinanceFormulas.realOptionDeferValue(
                    p(params, "projectValue"),
                    p(params, "investmentCost"),
                    p(params, "riskFreeRate"),
                    p(params, "timeToDecision"),
                    p(params, "volatility"))
            case 428:
                return AcademicFinanceFormulas.damodaranTerminalValueFcff(
                    p(params, "fcffNextPeriod"), p(params, "wacc"), p(params, "stableGrowth"))
            case 429:
                return AcademicFinanceFormulas.accountingBreakevenEbit(
                    p(params, "fixedCosts"), p(params, "contributionMarginRatio"))
            case 430:
                return AcademicFinanceFormulas.financialBreakevenEbit(p(params, "interestExpense"))
            case 431:
                return \
                EfficientFrontierFormulas.globalMinimumVarianceWeights(FormulaEvaluatePhase4.cov2FromParams(params))[0]
            case 432:
                returns = requireFlows(req.cashFlows)
                cov = FormulaEvaluatePhase4.cov2FromParams(params)
                weights = EfficientFrontierFormulas.tangencyPortfolioWeights(
                    returns, cov, p(params, "riskFree"))
                return RiskReturnFormulas.portfolioReturn(weights, returns)
            case 433:
                returns = requireFlows(req.cashFlows)
                cov = FormulaEvaluatePhase4.cov2FromParams(params)
                weights = EfficientFrontierFormulas.efficientFrontierWeights(
                    p(params, "targetReturn"), returns, cov)
                return EfficientFrontierFormulas.portfolioVariance(weights, cov)
            case 434:
                return EfficientFrontierFormulas.portfolioVariance(
                    requireFlows(req.cashFlows), FormulaEvaluatePhase4.cov2FromParams(params))
            case 435:
                return EfficientFrontierFormulas.portfolioStdDev(
                    requireFlows(req.cashFlows), FormulaEvaluatePhase4.cov2FromParams(params))
            case 436:
                return EfficientFrontierFormulas.globalMinimumVarianceReturn(
                    requireFlows(req.cashFlows), FormulaEvaluatePhase4.cov2FromParams(params))
            case 437:
                return EfficientFrontierFormulas.globalMinimumVarianceStdDev(
                    FormulaEvaluatePhase4.cov2FromParams(params))
            case 438:
                return EfficientFrontierFormulas.efficientFrontierReturnAtStdDev(
                    p(params, "targetStdDev"),
                    requireFlows(req.cashFlows),
                    FormulaEvaluatePhase4.cov2FromParams(params),
                    p(params, "riskFree"))
            case 439:
                distressCosts = requireFlows3(req.cashFlows3)
                distressProb = p(params, "distressProb")
                distressProbabilities = replicateScalar(distressProb, distressCosts)
                return ApvFullFormulas.adjustedPresentValueFull(
                    p(params, "unleveredCost"),
                    requireFlows(req.cashFlows),
                    requireFlows(req.cashFlows2),
                    p(params, "taxRate"),
                    distressProbabilities,
                    distressCosts,
                    p(params, "discountRate"))
            case 440:
                return ApvFullFormulas.presentValueInterestTaxShieldSchedule(
                    requireFlows(req.cashFlows), p(params, "taxRate"), p(params, "discountRate"))
            case 441:
                return ApvFullFormulas.presentValueDistressCostSchedule(
                    requireFlows(req.cashFlows),
                    requireFlows(req.cashFlows2),
                    p(params, "discountRate"))
            case 442:
                return ApvFullFormulas.distressProbabilityFromInterestCoverage(
                    p(params, "interestCoverageRatio"))
            case 443:
                return ApvFullFormulas.directBankruptcyCost(
                    p(params, "firmValue"), p(params, "directCostFraction"))
            case 444:
                return ApvFullFormulas.adjustedPresentValueWithIndirectDistress(
                    p(params, "baseApv"), p(params, "indirectDistressCostPv"))
            case 445:
                return TrinomialOptionsFormulas.trinomialAmericanCall(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    optional(params, "dividendYield", FinanceMath.bd(0)),
                    p(params, "volatility"),
                    p(params, "timeToMaturity"),
                    periods(params, "steps"))
            case 446:
                return TrinomialOptionsFormulas.trinomialAmericanPut(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    optional(params, "dividendYield", FinanceMath.bd(0)),
                    p(params, "volatility"),
                    p(params, "timeToMaturity"),
                    periods(params, "steps"))
            case 447:
                return TrinomialOptionsFormulas.trinomialEuropeanCall(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    optional(params, "dividendYield", FinanceMath.bd(0)),
                    p(params, "volatility"),
                    p(params, "timeToMaturity"),
                    periods(params, "steps"))
            case 448:
                return TrinomialOptionsFormulas.trinomialDx(p(params, "volatility"), deltaTime(params))
            case 449:
                return TrinomialOptionsFormulas.trinomialUpProbability(
                    p(params, "riskFreeRate"),
                    optional(params, "dividendYield", FinanceMath.bd(0)),
                    p(params, "volatility"),
                    deltaTime(params))
            case 450:
                return TrinomialOptionsFormulas.earlyExercisePremium(
                    p(params, "americanPrice"), p(params, "europeanPrice"))
            case 451:
                return FactorModelFormulas.famaFrenchFiveFactorReturn(
                    p(params, "riskFree"),
                    p(params, "marketRiskPremium"),
                    p(params, "smbPremium"),
                    p(params, "hmlPremium"),
                    p(params, "rmwPremium"),
                    p(params, "cmaPremium"),
                    p(params, "betaMarket"),
                    p(params, "betaSize"),
                    p(params, "betaValue"),
                    p(params, "betaProfitability"),
                    p(params, "betaInvestment"))
            case 452:
                return FactorModelFormulas.famaFrenchSixFactorWithMomentum(
                    p(params, "riskFree"),
                    p(params, "marketRiskPremium"),
                    p(params, "smbPremium"),
                    p(params, "hmlPremium"),
                    p(params, "rmwPremium"),
                    p(params, "cmaPremium"),
                    p(params, "momentumPremium"),
                    p(params, "betaMarket"),
                    p(params, "betaSize"),
                    p(params, "betaValue"),
                    p(params, "betaProfitability"),
                    p(params, "betaInvestment"),
                    p(params, "betaMomentum"))
            case 453:
                return FactorModelFormulas.factorContribution(
                    p(params, "beta"), p(params, "factorPremium"))
            case 454:
                return FactorModelFormulas.activeFactorReturn(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 455:
                return FactorModelFormulas.multiFactorExpectedReturn(
                    p(params, "riskFree"),
                    requireFlows(req.cashFlows),
                    requireFlows(req.cashFlows2))
            case _:
                raise FormulaErrors.unsupportedInPhase(4, n)

    @staticmethod
    def specs() -> List[FormulaEvalSpec]:
        return [FormulaEvaluatePhase4.specOf(n) for n in range(406, 455 + 1)]

    @staticmethod
    def specOf(n: int) -> FormulaEvalSpec:
        match n:
            case 406:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("price1", "P1", "1.20"),
                                                  FormulaEvaluatePhase4.paramSpec("price0", "P0", "1.00"))
            case 407:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("futureValue", "FV", "1000"),
                                                  FormulaEvaluatePhase4.paramSpec("rate", "r", "0.08"),
                                                  FormulaEvaluatePhase4.paramSpec("time", "T", "5"))
            case 408:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("nominalRate", "r_nom", "0.05"),
                                                  FormulaEvaluatePhase4.paramSpec("inflationRate", "ﾏ", "0.03"))
            case 409:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("realRate", "r_real", "0.02"),
                                                  FormulaEvaluatePhase4.paramSpec("inflationRate", "ﾏ", "0.03"))
            case 410:
                return FormulaEvaluatePhase4.spec(n, FormulaEvaluatePhase4.paramSpec("unleveredValue", "VU", "900"))
            case 411:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("unleveredCostOfEquity", "R0",
                                                                                  "0.12"),
                                                  FormulaEvaluatePhase4.paramSpec("costOfDebt", "Rd", "0.06"),
                                                  FormulaEvaluatePhase4.paramSpec("debtToEquity", "D/E", "0.5"))
            case 412:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase4.paramSpec("marketRiskPremium", "Rm-Rf", "0.06"),
                                                  FormulaEvaluatePhase4.paramSpec("smbPremium", "SMB", "0.02"),
                                                  FormulaEvaluatePhase4.paramSpec("hmlPremium", "HML", "0.03"),
                                                  FormulaEvaluatePhase4.paramSpec("betaMarket", "ﾎｲ_m", "1.0"),
                                                  FormulaEvaluatePhase4.paramSpec("betaSize", "ﾎｲ_s", "0.2"),
                                                  FormulaEvaluatePhase4.paramSpec("betaValue", "ﾎｲ_v", "0.1"))
            case 413:
                return FormulaEvaluatePhase4.specPeriods(n, "steps", "2",
                                                         FormulaEvaluatePhase4.paramSpec("spot", "S", "50"),
                                                         FormulaEvaluatePhase4.paramSpec("strike", "K", "50"),
                                                         FormulaEvaluatePhase4.paramSpec("riskFreeRate", "r", "0.05"),
                                                         FormulaEvaluatePhase4.paramSpec("volatility", "param", "0.30"),
                                                         FormulaEvaluatePhase4.paramSpec("timeToMaturity", "T", "1"))
            case 414:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("targetWeightDebt", "Wd", "0.30"),
                                                  FormulaEvaluatePhase4.paramSpec("costOfDebt", "Rd", "0.06"),
                                                  FormulaEvaluatePhase4.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase4.paramSpec("targetWeightPreferred", "Wp",
                                                                                  "0.10"),
                                                  FormulaEvaluatePhase4.paramSpec("costOfPreferred", "Rp", "0.08"),
                                                  FormulaEvaluatePhase4.paramSpec("targetWeightEquity", "We", "0.60"),
                                                  FormulaEvaluatePhase4.paramSpec("costOfEquity", "Re", "0.12"))
            case 415 | 421:
                return FormulaEvaluatePhase4.specFlows(n, FormulaEvaluatePhase4.paramSpec("weight1", "W1", "0.6"))
            case 416:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("liabilityDuration", "D_L", "5.0"),
                                                  FormulaEvaluatePhase4.paramSpec("assetDuration", "D_A", "4.0"))
            case 417:
                return FormulaEvaluatePhase4.specFlowsWithDefault(n, FormulaEvalFlowDefaults.ZERO_COUPON_YIELDS)
            case 418:
                return FormulaEvaluatePhase4.specFlows(n)
            case 419:
                return FormulaEvaluatePhase4.specPeriods(n, "periodsPerYear", "252",
                                                         FormulaEvaluatePhase4.paramSpec("periodicSharpe", "Sharpe",
                                                                                         "0.15"))
            case 420:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("correlation", "param", "0.3"),
                                                  FormulaEvaluatePhase4.paramSpec("stdDev1", "param", "0.20"),
                                                  FormulaEvaluatePhase4.paramSpec("stdDev2", "param", "0.30"))
            case 422:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase4.paramSpec("beta", "ﾎｲ", "1.2"),
                                                  FormulaEvaluatePhase4.paramSpec("equityRiskPremium", "ERP", "0.06"))
            case 423:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("spot", "S", "100"),
                                                  FormulaEvaluatePhase4.paramSpec("domesticRate", "r_d", "0.05"),
                                                  FormulaEvaluatePhase4.paramSpec("foreignRate", "r_f", "0.03"),
                                                  FormulaEvaluatePhase4.paramSpec("time", "T", "1"))
            case 424:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("forwardRate", "F", "1.02"),
                                                  FormulaEvaluatePhase4.paramSpec("spotRate", "S", "1.00"),
                                                  FormulaEvaluatePhase4.paramSpec("domesticRate", "r_d", "0.05"),
                                                  FormulaEvaluatePhase4.paramSpec("foreignRate", "r_f", "0.03"))
            case 425:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("modifiedDuration", "ModDur", "6"),
                                                  FormulaEvaluatePhase4.paramSpec("convexity", "C", "40"),
                                                  FormulaEvaluatePhase4.paramSpec("yieldChange", "ﾎ輩", "0.01"))
            case 426:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("portfolioReturn", "Rp", "0.12"),
                                                  FormulaEvaluatePhase4.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase4.paramSpec("portfolioStdDev", "ﾏパ", "0.18"))
            case 427:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("projectValue", "V", "200"),
                                                  FormulaEvaluatePhase4.paramSpec("investmentCost", "I", "150"),
                                                  FormulaEvaluatePhase4.paramSpec("riskFreeRate", "r", "0.05"),
                                                  FormulaEvaluatePhase4.paramSpec("timeToDecision", "T", "2"),
                                                  FormulaEvaluatePhase4.paramSpec("volatility", "param", "0.35"))
            case 428:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("fcffNextPeriod", "FCFF1", "120"),
                                                  FormulaEvaluatePhase4.paramSpec("wacc", "WACC", "0.10"),
                                                  FormulaEvaluatePhase4.paramSpec("stableGrowth", "g", "0.03"))
            case 429:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("fixedCosts", "FC", "100000"),
                                                  FormulaEvaluatePhase4.paramSpec("contributionMarginRatio", "CM/S",
                                                                                  "0.40"))
            case 430:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("interestExpense", "Interest", "20"))
            case 431:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("c11", "ﾏδｲ", "0.04"),
                                                  FormulaEvaluatePhase4.paramSpec("c12", "Cov12", "0.006"),
                                                  FormulaEvaluatePhase4.paramSpec("c22", "ﾏδｲ", "0.09"))
            case 432 | 436:
                return FormulaEvaluatePhase4.specFlowsWithDefault(
                    n,
                    FormulaEvalFlowDefaults.EXPECTED_RETURNS_TWO,
                    FormulaEvaluatePhase4.paramSpec("c11", "ﾏδｲ", "0.04"),
                    FormulaEvaluatePhase4.paramSpec("c12", "Cov12", "0.006"),
                    FormulaEvaluatePhase4.paramSpec("c22", "ﾏδｲ", "0.09"),
                    FormulaEvaluatePhase4.paramSpec("riskFree", "Rf", "0.03"))
            case 433:
                return FormulaEvaluatePhase4.specFlowsWithDefault(
                    n,
                    FormulaEvalFlowDefaults.EXPECTED_RETURNS_TWO,
                    FormulaEvaluatePhase4.paramSpec("c11", "ﾏδｲ", "0.04"),
                    FormulaEvaluatePhase4.paramSpec("c12", "Cov12", "0.006"),
                    FormulaEvaluatePhase4.paramSpec("c22", "ﾏδｲ", "0.09"),
                    FormulaEvaluatePhase4.paramSpec("targetReturn", "ﾎｼ*", "0.10"))
            case 434 | 435:
                return FormulaEvaluatePhase4.specFlowsWithDefault(
                    n,
                    FormulaEvalFlowDefaults.WEIGHTS_TWO,
                    FormulaEvaluatePhase4.paramSpec("c11", "ﾏδｲ", "0.04"),
                    FormulaEvaluatePhase4.paramSpec("c12", "Cov12", "0.006"),
                    FormulaEvaluatePhase4.paramSpec("c22", "ﾏδｲ", "0.09"))
            case 437:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("c11", "ﾏδｲ", "0.04"),
                                                  FormulaEvaluatePhase4.paramSpec("c12", "Cov12", "0.006"),
                                                  FormulaEvaluatePhase4.paramSpec("c22", "ﾏδｲ", "0.09"))
            case 438:
                return FormulaEvaluatePhase4.specFlowsWithDefault(
                    n,
                    FormulaEvalFlowDefaults.EXPECTED_RETURNS_TWO,
                    FormulaEvaluatePhase4.paramSpec("c11", "ﾏδｲ", "0.04"),
                    FormulaEvaluatePhase4.paramSpec("c12", "Cov12", "0.006"),
                    FormulaEvaluatePhase4.paramSpec("c22", "ﾏδｲ", "0.09"),
                    FormulaEvaluatePhase4.paramSpec("riskFree", "Rf", "0.03"),
                    FormulaEvaluatePhase4.paramSpec("targetStdDev", "param", "0.15"))
            case 439:
                return FormulaEvaluatePhase4.specThreeFlows(n,
                                                            FormulaEvaluatePhase4.paramSpec("unleveredCost", "Ku",
                                                                                            "0.10"),
                                                            FormulaEvaluatePhase4.paramSpec("taxRate", "T", "0.30"),
                                                            FormulaEvaluatePhase4.paramSpec("discountRate", "r",
                                                                                            "0.08"),
                                                            FormulaEvaluatePhase4.paramSpec("distressProb",
                                                                                            "P(distress)", "0.10"))
            case 440:
                return FormulaEvaluatePhase4.specFlows(n,
                                                       FormulaEvaluatePhase4.paramSpec("taxRate", "T", "0.30"),
                                                       FormulaEvaluatePhase4.paramSpec("discountRate", "r", "0.08"))
            case 441:
                return FormulaEvaluatePhase4.specTwoFlows(n,
                                                          FormulaEvaluatePhase4.paramSpec("discountRate", "r", "0.08"))
            case 442:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("interestCoverageRatio", "Coverage",
                                                                                  "2.0"))
            case 443:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("firmValue", "V", "1000"),
                                                  FormulaEvaluatePhase4.paramSpec("directCostFraction", "Fraction",
                                                                                  "0.10"))
            case 444:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("baseApv", "APV", "850"),
                                                  FormulaEvaluatePhase4.paramSpec("indirectDistressCostPv",
                                                                                  "PV(indirect)", "25"))
            case 445 | 446 | 447:
                return FormulaEvaluatePhase4.specPeriods(n, "steps", "40",
                                                         FormulaEvaluatePhase4.paramSpec("spot", "S", "50"),
                                                         FormulaEvaluatePhase4.paramSpec("strike", "K", "50"),
                                                         FormulaEvaluatePhase4.paramSpec("riskFreeRate", "r", "0.05"),
                                                         FormulaEvaluatePhase4.paramSpec("volatility", "param", "0.30"),
                                                         FormulaEvaluatePhase4.paramSpec("timeToMaturity", "T", "1"),
                                                         FormulaEvaluatePhase4.paramSpec("dividendYield", "q", "0"))
            case 448:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("volatility", "param", "0.30"),
                                                  FormulaEvaluatePhase4.paramSpec("deltaTime", "ﾎ杯", "0.025"),
                                                  FormulaEvaluatePhase4.paramSpec("time", "T", "1"),
                                                  FormulaEvaluatePhase4.paramSpec("steps", "Steps", "40"))
            case 449:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("riskFreeRate", "r", "0.05"),
                                                  FormulaEvaluatePhase4.paramSpec("volatility", "param", "0.30"),
                                                  FormulaEvaluatePhase4.paramSpec("dividendYield", "q", "0"),
                                                  FormulaEvaluatePhase4.paramSpec("deltaTime", "ﾎ杯", "0.025"),
                                                  FormulaEvaluatePhase4.paramSpec("time", "T", "1"),
                                                  FormulaEvaluatePhase4.paramSpec("steps", "Steps", "40"))
            case 450:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("americanPrice", "American", "6.50"),
                                                  FormulaEvaluatePhase4.paramSpec("europeanPrice", "European", "6.20"))
            case 451:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("riskFree", "Rf", "0.02"),
                                                  FormulaEvaluatePhase4.paramSpec("marketRiskPremium", "Rm-Rf", "0.06"),
                                                  FormulaEvaluatePhase4.paramSpec("smbPremium", "SMB", "0.02"),
                                                  FormulaEvaluatePhase4.paramSpec("hmlPremium", "HML", "0.03"),
                                                  FormulaEvaluatePhase4.paramSpec("rmwPremium", "RMW", "0.01"),
                                                  FormulaEvaluatePhase4.paramSpec("cmaPremium", "CMA", "0.01"),
                                                  FormulaEvaluatePhase4.paramSpec("betaMarket", "ﾎｲ_m", "1.0"),
                                                  FormulaEvaluatePhase4.paramSpec("betaSize", "ﾎｲ_s", "0.2"),
                                                  FormulaEvaluatePhase4.paramSpec("betaValue", "ﾎｲ_v", "0.1"),
                                                  FormulaEvaluatePhase4.paramSpec("betaProfitability", "ﾎｲ_r", "0.05"),
                                                  FormulaEvaluatePhase4.paramSpec("betaInvestment", "ﾎｲ_c", "0.05"))
            case 452:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("riskFree", "Rf", "0.02"),
                                                  FormulaEvaluatePhase4.paramSpec("marketRiskPremium", "Rm-Rf", "0.06"),
                                                  FormulaEvaluatePhase4.paramSpec("smbPremium", "SMB", "0.02"),
                                                  FormulaEvaluatePhase4.paramSpec("hmlPremium", "HML", "0.03"),
                                                  FormulaEvaluatePhase4.paramSpec("rmwPremium", "RMW", "0.01"),
                                                  FormulaEvaluatePhase4.paramSpec("cmaPremium", "CMA", "0.01"),
                                                  FormulaEvaluatePhase4.paramSpec("momentumPremium", "MOM", "0.04"),
                                                  FormulaEvaluatePhase4.paramSpec("betaMarket", "ﾎｲ_m", "1.0"),
                                                  FormulaEvaluatePhase4.paramSpec("betaSize", "ﾎｲ_s", "0.2"),
                                                  FormulaEvaluatePhase4.paramSpec("betaValue", "ﾎｲ_v", "0.1"),
                                                  FormulaEvaluatePhase4.paramSpec("betaProfitability", "ﾎｲ_r", "0.05"),
                                                  FormulaEvaluatePhase4.paramSpec("betaInvestment", "ﾎｲ_c", "0.05"),
                                                  FormulaEvaluatePhase4.paramSpec("betaMomentum", "ﾎｲ_UMD", "0.15"))
            case 453:
                return FormulaEvaluatePhase4.spec(n,
                                                  FormulaEvaluatePhase4.paramSpec("beta", "ﾎｲ", "0.5"),
                                                  FormulaEvaluatePhase4.paramSpec("factorPremium", "Premium", "0.03"))
            case 454:
                return FormulaEvaluatePhase4.specTwoFlows(
                    n, FormulaEvalFlowDefaults.FACTOR_BETAS_TWO, FormulaEvalFlowDefaults.FACTOR_PREMIUMS_TWO)
            case 455:
                return FormulaEvaluatePhase4.specTwoFlows(
                    n,
                    FormulaEvalFlowDefaults.FACTOR_BETAS_TWO,
                    FormulaEvalFlowDefaults.FACTOR_PREMIUMS_TWO,
                    FormulaEvaluatePhase4.paramSpec("riskFree", "Rf", "0.03"))
            case _:
                raise FormulaErrors.noSpec(n)

    @staticmethod
    def paramSpec(key: str, label: str, defaultValue: str) -> FormulaEvalParamSpec:
        return FormulaEvalParamSpec(key, clean_parameter_label(key, label), defaultValue)

    @staticmethod
    def spec(n: int, *params: FormulaEvalParamSpec) -> FormulaEvalSpec:
        return FormulaEvalSpec.of(n, list(params), False, False, False, False)

    @staticmethod
    def specPeriods(n, *args):
        if args and isinstance(args[0], str):
            period_key, period_default = args[0], args[1]
            params = list(args[2:])
        else:
            period_key, period_default = args[-2], args[-1]
            params = list(args[:-2])
        all_params = list(params) + [FormulaEvalParamSpec(period_key, "Periods", str(period_default))]
        return FormulaEvalSpec.of(n, all_params, False, False, False, True)

    @staticmethod
    def specFlows(n: int, *params: FormulaEvalParamSpec) -> FormulaEvalSpec:
        return FormulaEvalSpec.of(n, list(params), True, False, False, False)

    @staticmethod
    def specFlowsWithPeriod(n: int, periodKey: str, periodDefault: str,
                            *params: FormulaEvalParamSpec) -> FormulaEvalSpec:
        all_params = list(params) + [FormulaEvalParamSpec(periodKey, "Periods", periodDefault)]
        return FormulaEvalSpec.of(n, all_params, True, False, False, True)

    @staticmethod
    def specFlowsOnly(n: int, *args) -> FormulaEvalSpec:
        if not args:
            return FormulaEvalSpec.of(n, [], True, False, False, False)
        if isinstance(args[0], str):
            return FormulaEvalSpec.of(n, [], True, False, False, False)
        return FormulaEvalSpec.of(n, [args[0]], True, False, False, False)

    @staticmethod
    def specFlowsPeriods(n, p1, p2, periodKey, periodDefault, defaultFlows=""):
        return FormulaEvalSpec.of(
            n,
            [p1, p2, FormulaEvalParamSpec(periodKey, "Periods", periodDefault)],
            True, False, False, True,
        )

    @staticmethod
    def specTwoFlows(n, defaultFlows="", defaultFlows2="", *params):
        from func.dom.formula.eval.formula_eval_flow_defaults import FormulaEvalFlowDefaults
        # Overloads from Java: (n, flows, flows2), (n, flows, flows2, *paramSpecs), (n, *paramSpecs)
        args = [defaultFlows, defaultFlows2, *params]
        flow1 = FormulaEvalFlowDefaults.PROBABILITIES
        flow2 = FormulaEvalFlowDefaults.RETURNS
        extra = []
        i = 0
        if i < len(args) and isinstance(args[i], str):
            flow1 = args[i]
            i += 1
        if i < len(args) and isinstance(args[i], str):
            flow2 = args[i]
            i += 1
        while i < len(args):
            if hasattr(args[i], "key"):
                extra.append(args[i])
            i += 1
        return FormulaEvalSpec.withFlowDefaults(
            n, extra, True, True, False, False, flow1, flow2, ""
        )

    @staticmethod
    def cov2FromParams(params):
        c11 = p(params, "c11")
        c12 = p(params, "c12")
        c22 = p(params, "c22")
        return [
            [c11, c12],
            [c12, c22],
        ]

    @staticmethod
    def specThreeFlows(n, *params):
        return FormulaEvalSpec.of(n, list(params), True, True, True, False)

    @staticmethod
    def specFlowsWithDefault(n, defaultFlows, *params):
        return FormulaEvalSpec.withFlowDefaults(n, list(params), True, False, False, False, defaultFlows, "", "")
