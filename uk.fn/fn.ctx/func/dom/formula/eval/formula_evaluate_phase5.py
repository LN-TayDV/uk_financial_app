"""FormulaEvaluatePhase5 — Java port (auto-converted dispatch + specs)."""
from __future__ import annotations

from decimal import Decimal
from typing import List, Mapping

from func.dom.formula.capitalstructure.capital_structure_analysis_formulas import CapitalStructureAnalysisFormulas
from func.dom.formula.capitalstructure.capital_structure_scenario_engine import CapitalStructureScenarioEngine
from func.dom.formula.capitalstructure.capital_structure_scenario_input import CapitalStructureScenarioInput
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
from func.dom.formula.scenario.apv_capital_structure_scenario_engine import ApvCapitalStructureScenarioEngine
from func.dom.formula.scenario.apv_scenario_overlay import ApvScenarioOverlay
from func.dom.formula.scenario.finance_scenario_engine import FinanceScenarioEngine
from func.dom.formula.scenario.portfolio_scenario_engine import PortfolioScenarioEngine
from func.dom.formula.scenario.portfolio_scenario_input import PortfolioScenarioInput

p = FormulaEvaluateParams.p
periods = FormulaEvaluateParams.periods
requireFlows = FormulaEvaluateParams.requireFlows
requireFlows3 = FormulaEvaluateParams.requireFlows3
optional = FormulaEvaluateParams.optional


class FormulaEvaluatePhase5:
    @staticmethod
    def supports(formulaNumber: int) -> bool:
        return formulaNumber >= 456 and formulaNumber <= 510

    @staticmethod
    def evaluate(req: FormulaEvaluateRequest) -> FormulaEvaluateResponse:
        n = req.formulaNumber
        FormulaCatalog.validateNumber(n)
        if not FormulaEvaluatePhase5.supports(n):
            return FormulaEvaluateResponse.unsupported(n, FormulaUiPhase.P5.id())
        params = req.params
        result = FormulaEvaluatePhase5._dispatch(n, req, params)
        return FormulaEvaluateResponse.ok(n, FormulaUiPhase.P5.id(), result)

    @staticmethod
    def _dispatch(n: int, req: FormulaEvaluateRequest, params: Mapping[str, Decimal]) -> Decimal:
        match n:
            case 456:
                return CapitalStructureAnalysisFormulas.debtToEquity(
                    p(params, "debt"), p(params, "equity"))
            case 457:
                return CapitalStructureAnalysisFormulas.equityToDebt(
                    p(params, "equity"), p(params, "debt"))
            case 458:
                return CapitalStructureAnalysisFormulas.debtWeight(
                    p(params, "debt"), p(params, "equity"))
            case 459:
                return CapitalStructureAnalysisFormulas.equityWeight(
                    p(params, "debt"), p(params, "equity"))
            case 460:
                return CapitalStructureAnalysisFormulas.modiglianiMillerCostOfEquityWithTaxes(
                    p(params, "unleveredCostOfEquity"),
                    p(params, "costOfDebt"),
                    p(params, "debtToEquity"),
                    p(params, "taxRate"))
            case 461:
                return CapitalStructureAnalysisFormulas.waccDebtEquity(
                    p(params, "debt"),
                    p(params, "equity"),
                    p(params, "costOfDebt"),
                    p(params, "costOfEquity"),
                    p(params, "taxRate"))
            case 462:
                return CapitalStructureAnalysisFormulas.waccAtDebtLevel(
                    p(params, "firmValue"),
                    p(params, "debt"),
                    p(params, "costOfDebt"),
                    p(params, "taxRate"),
                    p(params, "riskFree"),
                    p(params, "unleveredBeta"),
                    p(params, "marketReturn"))
            case 463:
                return CapitalStructureAnalysisFormulas.netIncome(
                    p(params, "ebit"),
                    p(params, "interest"),
                    p(params, "taxRate"),
                    optional(params, "preferredDividends", FinanceMath.bd(0)))
            case 464:
                return CapitalStructureAnalysisFormulas.earningsPerShare(
                    p(params, "ebit"),
                    p(params, "interest"),
                    p(params, "taxRate"),
                    optional(params, "preferredDividends", FinanceMath.bd(0)),
                    p(params, "sharesOutstanding"))
            case 465:
                return CapitalStructureAnalysisFormulas.ebitEpsIndifferencePoint(
                    p(params, "interestPlanA"),
                    p(params, "sharesPlanA"),
                    p(params, "interestPlanB"),
                    p(params, "sharesPlanB"))
            case 466:
                return CapitalStructureAnalysisFormulas.interestExpense(
                    p(params, "costOfDebt"), p(params, "debt"))
            case 467:
                return CapitalStructureAnalysisFormulas.sharesRepurchased(
                    p(params, "debtProceeds"), p(params, "sharePrice"))
            case 468:
                return CapitalStructureAnalysisFormulas.sharesAfterRepurchase(
                    p(params, "sharesBefore"), p(params, "sharesRepurchased"))
            case 469:
                return CapitalStructureAnalysisFormulas.epsAccretionPercent(
                    p(params, "newEps"), p(params, "oldEps"))
            case 470:
                return CapitalStructureAnalysisFormulas.debtToEnterpriseValue(
                    p(params, "debt"), p(params, "enterpriseValue"))
            case 471:
                return CapitalStructureAnalysisFormulas.netDebtToEnterpriseValue(
                    p(params, "netDebt"), p(params, "enterpriseValue"))
            case 472:
                return CapitalStructureAnalysisFormulas.equityValueFromFirmValue(
                    p(params, "firmValue"), p(params, "debt"))
            case 473:
                return CapitalStructureAnalysisFormulas.firmValueFromCapital(
                    p(params, "debt"), p(params, "equity"))
            case 474:
                return CapitalStructureAnalysisFormulas.returnOnEquity(
                    p(params, "netIncome"), p(params, "equity"))
            case 475:
                return CapitalStructureAnalysisFormulas.degreeOfFinancialLeverageAtPoint(
                    p(params, "ebit"), p(params, "interest"))
            case 476:
                return CapitalStructureAnalysisFormulas.percentChangeEpsFromEbit(
                    p(params, "percentChangeEbit"), p(params, "dfl"))
            case 477:
                return CapitalStructureAnalysisFormulas.modiglianiMillerValueWithTaxes(
                    p(params, "unleveredValue"), p(params, "taxRate"), p(params, "debt"))
            case 478:
                return CapitalStructureAnalysisFormulas.costOfEquityAtDebtToEquity(
                    p(params, "unleveredBeta"),
                    p(params, "debtToEquity"),
                    p(params, "taxRate"),
                    p(params, "riskFree"),
                    p(params, "marketReturn"))
            case 479:
                return CapitalStructureAnalysisFormulas.financialBreakevenEbit(
                    p(params, "interest"),
                    optional(params, "preferredDividends", FinanceMath.bd(0)),
                    p(params, "taxRate"))
            case 480:
                return CapitalStructureAnalysisFormulas.cashFlowToCreditors(
                    p(params, "interestPaid"), p(params, "netNewBorrowing"))
            case 481:
                return CapitalStructureAnalysisFormulas.cashFlowToStockholders(
                    p(params, "dividendsPaid"), p(params, "netNewEquity"))
            case 482:
                return CapitalStructureAnalysisFormulas.equityMultiplierFromDebtToEquity(
                    p(params, "debtToEquity"))
            case 483:
                return CapitalStructureAnalysisFormulas.targetDebtFromLeverageRatio(
                    p(params, "targetDebtWeight"), p(params, "firmValue"))
            case 484:
                return CapitalStructureAnalysisFormulas.distressProbability(
                    p(params, "ebit"), p(params, "interest"))
            case 485:
                return CapitalStructureAnalysisFormulas.degreeOfOperatingLeverageAtPoint(
                    p(params, "contributionMargin"), p(params, "ebit"))
            case 486:
                return CapitalStructureScenarioEngine.evaluateAtDebt(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "targetDebt"),
                    p(params, "baselineDebt"),
                    0,
                    "eval").wacc()
            case 487:
                return CapitalStructureScenarioEngine.debtCapitalScenarios(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "baselineDebt"),
                    debtLevels(req, params))[0].wacc()
            case 488:
                return CapitalStructureScenarioEngine.ebitStressScenarios(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "fixedDebt"),
                    p(params, "baselineDebt"),
                    requireFlows(req.cashFlows))[0].eps()
            case 489:
                return CapitalStructureScenarioEngine.findMinimumWaccScenario(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "baselineDebt"),
                    debtLevels(req, params)).wacc()
            case 490:
                return CapitalStructureScenarioEngine.compareFinancingPlans(
                    p(params, "ebit"),
                    p(params, "taxRate"),
                    financingPlanA(params),
                    financingPlanB(params)).ebitIndifference()
            case 491:
                return ApvCapitalStructureScenarioEngine.evaluateAtDebtWithApv(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "targetDebt"),
                    p(params, "baselineDebt"),
                    FormulaEvaluatePhase5.buildApvOverlay(req, params),
                    0,
                    "apv-eval").apvFull()
            case 492:
                return ApvCapitalStructureScenarioEngine.apvDebtCapitalScenarios(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "baselineDebt"),
                    debtLevels(req, params),
                    FormulaEvaluatePhase5.buildApvOverlay(req, params))[0].apvFull()
            case 493:
                return ApvCapitalStructureScenarioEngine.findMaximumApvScenario(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "baselineDebt"),
                    debtLevels(req, params),
                    FormulaEvaluatePhase5.buildApvOverlay(req, params)).apvFull()
            case 494:
                return ApvCapitalStructureScenarioEngine.computeApvMetrics(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "debt"),
                    FormulaEvaluatePhase5.buildApvOverlay(req, params)).pvTaxShield()
            case 495:
                comparison = ApvCapitalStructureScenarioEngine.compareApvAndWaccOptima(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "baselineDebt"),
                    debtLevels(req, params),
                    FormulaEvaluatePhase5.buildApvOverlay(req, params))
                return FinanceMath.sub(
                    comparison.maximumApvScenario().debt(),
                    comparison.minimumWaccScenario().debt())
            case 496:
                return PortfolioScenarioEngine.evaluateAtWeights(
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params),
                    portfolioCurrentWeights(req, params, True),
                    0,
                    "current").sharpeRatio()
            case 497:
                return PortfolioScenarioEngine.totalRebalanceNotional(
                    PortfolioScenarioEngine.rebalancePlan(
                        portfolioCurrentWeights(req, params, True),
                        requireFlows2(req.cashFlows2),
                        p(params, "portfolioValue")))
            case 498:
                return PortfolioScenarioEngine.rebalanceToTangency(
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params)).sharpeRatio()
            case 499:
                return PortfolioScenarioEngine.efficientFrontierPoint(
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params),
                    p(params, "targetReturn")).stdDev()
            case 500:
                return PortfolioScenarioEngine.rebalanceToGlobalMinimumVariance(
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params)).stdDev()
            case 501:
                return PortfolioScenarioEngine.returnStressScenarios(
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params, False, False),
                    requireFlows(req.cashFlows))[0].dollarVar()
            case 502:
                return PortfolioScenarioEngine.volatilityStressScenario(
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params),
                    p(params, "volMultiplier")).stdDev()
            case 503:
                return PortfolioScenarioEngine.efficientFrontierSweep(
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params, False, False),
                    requireFlows(req.cashFlows))[0].sharpeRatio()
            case 504:
                tangency = PortfolioScenarioEngine.rebalanceToTangency(
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params))
                return PortfolioScenarioEngine.totalRebalanceNotional(tangency.rebalanceTrades())
            case 505:
                tangency = PortfolioScenarioEngine.rebalanceToTangency(
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params))
                return PortfolioScenarioEngine.rebalanceTurnoverRatio(
                    tangency.rebalanceTrades(), p(params, "portfolioValue"))
            case 506:
                return FinanceScenarioEngine.integratedAnalysis(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "baselineDebt"),
                    debtLevels(req, params),
                    FormulaEvaluatePhase5.buildApvOverlay(req, params),
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params, False, False)).maximumApvScenario().apvFull()
            case 507:
                return FinanceScenarioEngine.fullCapitalAndPortfolioPlan(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "baselineDebt"),
                    debtLevels(req, params),
                    FormulaEvaluatePhase5.buildApvOverlay(req, params),
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params, False, False)).rebalanceTurnoverRatio()
            case 508:
                return FinanceScenarioEngine.leveragePortfolioRiskSnapshot(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "currentDebt"),
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params)).portfolio().sharpeRatio()
            case 509:
                return FinanceScenarioEngine.combinedStressAnalysis(
                    FormulaEvaluatePhase5.buildCapitalInput(params),
                    p(params, "fixedDebt"),
                    p(params, "baselineDebt"),
                    requireFlows(req.cashFlows),
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params, False, False),
                    requireFlows2(req.cashFlows2)).returnStressScenarios()[0].expectedReturn()
            case 510:
                return FinanceScenarioEngine.compareRebalanceStrategies(
                    FormulaEvaluatePhase5.buildPortfolioInput(req, params)).tangencyRebalance().sharpeRatio()
            case _:
                raise FormulaErrors.unsupportedInPhase(5, n)

    @staticmethod
    def specs() -> List[FormulaEvalSpec]:
        return [FormulaEvaluatePhase5.specOf(n) for n in range(456, 510 + 1)]

    @staticmethod
    def specOf(n: int) -> FormulaEvalSpec:
        match n:
            case 456:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("debt", "D", "400"),
                                                  FormulaEvaluatePhase5.paramSpec("equity", "E", "600"))
            case 457:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("equity", "E", "600"),
                                                  FormulaEvaluatePhase5.paramSpec("debt", "D", "400"))
            case 458 | 459:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("debt", "D", "400"),
                                                  FormulaEvaluatePhase5.paramSpec("equity", "E", "600"))
            case 460:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("unleveredCostOfEquity", "Ru",
                                                                                  "0.12"),
                                                  FormulaEvaluatePhase5.paramSpec("costOfDebt", "Rd", "0.06"),
                                                  FormulaEvaluatePhase5.paramSpec("debtToEquity", "D/E", "0.5"),
                                                  FormulaEvaluatePhase5.paramSpec("taxRate", "T", "0.30"))
            case 461:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("debt", "D", "400"),
                                                  FormulaEvaluatePhase5.paramSpec("equity", "E", "600"),
                                                  FormulaEvaluatePhase5.paramSpec("costOfDebt", "Rd", "0.06"),
                                                  FormulaEvaluatePhase5.paramSpec("costOfEquity", "Re", "0.14"),
                                                  FormulaEvaluatePhase5.paramSpec("taxRate", "T", "0.30"))
            case 462:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("firmValue", "V", "1000"),
                                                  FormulaEvaluatePhase5.paramSpec("debt", "D", "400"),
                                                  FormulaEvaluatePhase5.paramSpec("costOfDebt", "Rd", "0.06"),
                                                  FormulaEvaluatePhase5.paramSpec("taxRate", "T", "0.30"),
                                                  FormulaEvaluatePhase5.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase5.paramSpec("unleveredBeta", "ﾎｲu", "1.0"),
                                                  FormulaEvaluatePhase5.paramSpec("marketReturn", "Rm", "0.10"))
            case 463:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("ebit", "EBIT", "200"),
                                                  FormulaEvaluatePhase5.paramSpec("interest", "Interest", "24"),
                                                  FormulaEvaluatePhase5.paramSpec("taxRate", "T", "0.30"),
                                                  FormulaEvaluatePhase5.paramSpec("preferredDividends", "Pref", "0"))
            case 464:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("ebit", "EBIT", "200"),
                                                  FormulaEvaluatePhase5.paramSpec("interest", "Interest", "24"),
                                                  FormulaEvaluatePhase5.paramSpec("taxRate", "T", "0.30"),
                                                  FormulaEvaluatePhase5.paramSpec("preferredDividends", "Pref", "0"),
                                                  FormulaEvaluatePhase5.paramSpec("sharesOutstanding", "Shares", "50"))
            case 465:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("interestPlanA", "I_a", "100"),
                                                  FormulaEvaluatePhase5.paramSpec("sharesPlanA", "S_a", "100"),
                                                  FormulaEvaluatePhase5.paramSpec("interestPlanB", "I_b", "50"),
                                                  FormulaEvaluatePhase5.paramSpec("sharesPlanB", "S_b", "80"))
            case 466:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("costOfDebt", "Rd", "0.06"),
                                                  FormulaEvaluatePhase5.paramSpec("debt", "D", "400"))
            case 467:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("debtProceeds", "Proceeds", "100"),
                                                  FormulaEvaluatePhase5.paramSpec("sharePrice", "P", "20"))
            case 468:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("sharesBefore", "S0", "50"),
                                                  FormulaEvaluatePhase5.paramSpec("sharesRepurchased", "Repurch", "5"))
            case 469:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("newEps", "EPS_new", "4.5"),
                                                  FormulaEvaluatePhase5.paramSpec("oldEps", "EPS_old", "4.0"))
            case 470:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("debt", "D", "400"),
                                                  FormulaEvaluatePhase5.paramSpec("enterpriseValue", "EV", "1000"))
            case 471:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("netDebt", "Net D", "350"),
                                                  FormulaEvaluatePhase5.paramSpec("enterpriseValue", "EV", "1000"))
            case 472:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("firmValue", "V", "1000"),
                                                  FormulaEvaluatePhase5.paramSpec("debt", "D", "400"))
            case 473:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("debt", "D", "400"),
                                                  FormulaEvaluatePhase5.paramSpec("equity", "E", "600"))
            case 474:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("netIncome", "NI", "120"),
                                                  FormulaEvaluatePhase5.paramSpec("equity", "E", "600"))
            case 475:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("ebit", "EBIT", "200"),
                                                  FormulaEvaluatePhase5.paramSpec("interest", "Interest", "24"))
            case 476:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("percentChangeEbit", "ﾎ忍BIT%",
                                                                                  "0.10"),
                                                  FormulaEvaluatePhase5.paramSpec("dfl", "DFL", "1.5"))
            case 477:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("unleveredValue", "VU", "900"),
                                                  FormulaEvaluatePhase5.paramSpec("taxRate", "T", "0.30"),
                                                  FormulaEvaluatePhase5.paramSpec("debt", "D", "400"))
            case 478:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("unleveredBeta", "ﾎｲu", "1.0"),
                                                  FormulaEvaluatePhase5.paramSpec("debtToEquity", "D/E", "0.5"),
                                                  FormulaEvaluatePhase5.paramSpec("taxRate", "T", "0.30"),
                                                  FormulaEvaluatePhase5.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase5.paramSpec("marketReturn", "Rm", "0.10"))
            case 479:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("interest", "Interest", "24"),
                                                  FormulaEvaluatePhase5.paramSpec("preferredDividends", "Pref", "0"),
                                                  FormulaEvaluatePhase5.paramSpec("taxRate", "T", "0.30"))
            case 480:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("interestPaid", "Interest", "24"),
                                                  FormulaEvaluatePhase5.paramSpec("netNewBorrowing", "ﾎ韮orrow", "10"))
            case 481:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("dividendsPaid", "Div", "50"),
                                                  FormulaEvaluatePhase5.paramSpec("netNewEquity", "ﾎ忍quity", "0"))
            case 482:
                return FormulaEvaluatePhase5.spec(n, FormulaEvaluatePhase5.paramSpec("debtToEquity", "D/E", "0.5"))
            case 483:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("targetDebtWeight", "Wd*", "0.40"),
                                                  FormulaEvaluatePhase5.paramSpec("firmValue", "V", "1000"))
            case 484:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("ebit", "EBIT", "200"),
                                                  FormulaEvaluatePhase5.paramSpec("interest", "Interest", "24"))
            case 485:
                return FormulaEvaluatePhase5.spec(n,
                                                  FormulaEvaluatePhase5.paramSpec("contributionMargin", "CM", "300"),
                                                  FormulaEvaluatePhase5.paramSpec("ebit", "EBIT", "200"))
            case 486:
                return FormulaEvaluatePhase5.specCapitalScenario(n,
                                                                 FormulaEvaluatePhase5.paramSpec("targetDebt", "D*",
                                                                                                 "500"),
                                                                 FormulaEvaluatePhase5.paramSpec("baselineDebt", "D0",
                                                                                                 "400"))
            case 487 | 489:
                return FormulaEvaluatePhase5.specCapitalDebtSweep(n)
            case 492 | 493 | 495 | 506 | 507:
                return FormulaEvaluatePhase5.specCapitalApvDebtSweep(n)
            case 488:
                return FormulaEvaluatePhase5.specCapitalEbitStress(n)
            case 490:
                return FormulaEvaluatePhase5.specFinancingComparison(n)
            case 491:
                return FormulaEvaluatePhase5.specCapitalApvScenario(n,
                                                                    FormulaEvaluatePhase5.paramSpec("targetDebt", "D*",
                                                                                                    "500"),
                                                                    FormulaEvaluatePhase5.paramSpec("baselineDebt",
                                                                                                    "D0", "400"))
            case 494:
                return FormulaEvaluatePhase5.specCapitalApvMetrics(n)
            case 496 | 498 | 500 | 504 | 505 | 510:
                return FormulaEvaluatePhase5.specPortfolio(n)
            case 497:
                return FormulaEvaluatePhase5.specPortfolioRebalance(n)
            case 499:
                return FormulaEvaluatePhase5.specPortfolio(n, FormulaEvaluatePhase5.paramSpec("targetReturn", "mu*",
                                                                                              "0.10"))
            case 501:
                return FormulaEvaluatePhase5.specPortfolioReturnStress(n)
            case 502:
                return FormulaEvaluatePhase5.specPortfolio(n, FormulaEvaluatePhase5.paramSpec("volMultiplier", "Vol*",
                                                                                              "1.5"))
            case 503:
                return FormulaEvaluatePhase5.specPortfolioFrontierSweep(n)
            case 508:
                return FormulaEvaluatePhase5.specLeveragePortfolio(n)
            case 509:
                return FormulaEvaluatePhase5.specCombinedStress(n)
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
    def buildCapitalInput(params):
        return CapitalStructureScenarioInput.of(
            p(params, "ebit"),
            p(params, "firmValue"),
            p(params, "sharesOutstanding"),
            params.get("sharePrice"),
            p(params, "costOfDebt"),
            p(params, "taxRate"),
            p(params, "riskFree"),
            p(params, "unleveredBeta"),
            p(params, "marketReturn"),
        )

    @staticmethod
    def buildPortfolioInput(req, params, *args):
        use_weights = True
        use_returns = True
        if len(args) == 1:
            use_weights = bool(args[0])
            use_returns = use_weights
        elif len(args) >= 2:
            use_weights = bool(args[0])
            use_returns = bool(args[1])
        return PortfolioScenarioInput(
            FormulaEvaluatePhase5._portfolioCurrentWeights(req, params, use_weights),
            FormulaEvaluatePhase5._portfolioExpectedReturns(req, params, use_returns),
            FormulaEvaluatePhase5._cov2FromParams(params),
            None,
            None,
            p(params, "riskFree"),
            p(params, "portfolioValue"),
            optional(params, "zScore", FinanceMath.bd("1.645")),
        )

    @staticmethod
    def buildApvOverlay(req, params):
        ufcf = (
            requireFlows(req.cashFlows)
            if req.cashFlows is not None and len(req.cashFlows) > 0
            else [FinanceMath.bd(100), FinanceMath.bd(110)]
        )
        return ApvScenarioOverlay(
            ufcf,
            p(params, "unleveredCostOfCapital"),
            p(params, "shieldAndDistressDiscountRate"),
            optional(params, "directDistressCostFraction", FinanceMath.bd(0)),
            optional(params, "indirectDistressCostPv", FinanceMath.bd(0)),
        )

    @staticmethod
    def _portfolioCurrentWeights(req, params, fromCashFlows: bool):
        if fromCashFlows and req.cashFlows is not None and len(req.cashFlows) >= 2:
            return requireFlows(req.cashFlows)
        return [FinanceMath.bd("0.5"), FinanceMath.bd("0.5")]

    @staticmethod
    def _portfolioExpectedReturns(req, params, fromCashFlows2: bool):
        if fromCashFlows2 and req.cashFlows2 is not None and len(req.cashFlows2) >= 2:
            return requireFlows(req.cashFlows2)
        return [FinanceMath.bd("0.08"), FinanceMath.bd("0.12")]

    @staticmethod
    def _cov2FromParams(params):
        c11 = p(params, "c11")
        c12 = p(params, "c12")
        c22 = p(params, "c22")
        return [
            [c11, c12],
            [c12, c22],
        ]

    @staticmethod
    def concat(*groups):
        out = []
        for g in groups:
            if g is None:
                continue
            if isinstance(g, (list, tuple)):
                out.extend(g)
            else:
                out.append(g)
        return out

    @staticmethod
    def capitalParams():
        p = FormulaEvaluatePhase5.paramSpec
        return [
            p("ebit", "EBIT", "200"),
            p("firmValue", "V", "1000"),
            p("sharesOutstanding", "Shares", "50"),
            p("sharePrice", "P", "20"),
            p("costOfDebt", "Rd", "0.06"),
            p("taxRate", "T", "0.30"),
            p("riskFree", "Rf", "0.03"),
            p("unleveredBeta", "betaU", "1.0"),
            p("marketReturn", "Rm", "0.10"),
        ]

    @staticmethod
    def apvParams():
        p = FormulaEvaluatePhase5.paramSpec
        return [
            p("unleveredCostOfCapital", "Ku", "0.10"),
            p("shieldAndDistressDiscountRate", "r", "0.08"),
            p("directDistressCostFraction", "Direct", "0.15"),
            p("indirectDistressCostPv", "PV(indirect)", "5"),
        ]

    @staticmethod
    def portfolioParams():
        p = FormulaEvaluatePhase5.paramSpec
        return [
            p("c11", "var1", "0.04"),
            p("c12", "Cov12", "0.006"),
            p("c22", "var2", "0.09"),
            p("riskFree", "Rf", "0.03"),
            p("portfolioValue", "PV", "1000000"),
            p("zScore", "Z", "1.645"),
        ]

    @staticmethod
    def mergeSpec(n, requiresCashFlows, requiresCashFlows2, base, extra):
        all_params = FormulaEvaluatePhase5.concat(base, extra)
        return FormulaEvalSpec.of(n, all_params, requiresCashFlows, requiresCashFlows2, False, False)

    @staticmethod
    def mergeSpecWithFlowDefaults(n, requiresCashFlows, requiresCashFlows2, base, defaultCashFlows, defaultCashFlows2,
                                  extra):
        all_params = FormulaEvaluatePhase5.concat(base, extra)
        return FormulaEvalSpec.withFlowDefaults(
            n, all_params, requiresCashFlows, requiresCashFlows2, False, False,
            defaultCashFlows, defaultCashFlows2, "",
        )

    @staticmethod
    def specCapitalScenario(n, *extra):
        return FormulaEvaluatePhase5.mergeSpec(n, False, False, FormulaEvaluatePhase5.capitalParams(), extra)

    @staticmethod
    def specCapitalDebtSweep(n):
        return FormulaEvaluatePhase5.mergeSpecWithFlowDefaults(
            n, True, False,
            FormulaEvaluatePhase5.concat(
                FormulaEvaluatePhase5.capitalParams(),
                FormulaEvaluatePhase5.paramSpec("baselineDebt", "D0", "400"),
                FormulaEvaluatePhase5.paramSpec("targetDebt", "D*", "600"),
            ),
            FormulaEvalFlowDefaults.DEBT_SWEEP_TWO, "", [],
        )

    @staticmethod
    def specCapitalApvDebtSweep(n):
        return FormulaEvaluatePhase5.mergeSpecWithFlowDefaults(
            n, False, False,
            FormulaEvaluatePhase5.concat(
                FormulaEvaluatePhase5.capitalParams(),
                FormulaEvaluatePhase5.paramSpec("baselineDebt", "D0", "400"),
                FormulaEvaluatePhase5.paramSpec("targetDebt", "D*", "600"),
                FormulaEvaluatePhase5.portfolioParams(),
            ),
            "", "", FormulaEvaluatePhase5.apvParams(),
        )

    @staticmethod
    def specCapitalEbitStress(n):
        return FormulaEvaluatePhase5.mergeSpec(
            n, True, False,
            FormulaEvaluatePhase5.concat(
                FormulaEvaluatePhase5.capitalParams(),
                FormulaEvaluatePhase5.paramSpec("fixedDebt", "D_fix", "400"),
                FormulaEvaluatePhase5.paramSpec("baselineDebt", "D0", "400"),
            ),
            [],
        )

    @staticmethod
    def specFinancingComparison(n):
        return FormulaEvaluatePhase5.spec(
            n,
            FormulaEvaluatePhase5.paramSpec("ebit", "EBIT", "400"),
            FormulaEvaluatePhase5.paramSpec("taxRate", "T", "0.30"),
            FormulaEvaluatePhase5.paramSpec("interestPlanA", "I_a", "60"),
            FormulaEvaluatePhase5.paramSpec("sharesPlanA", "S_a", "50"),
            FormulaEvaluatePhase5.paramSpec("preferredPlanA", "Pref_a", "0"),
            FormulaEvaluatePhase5.paramSpec("interestPlanB", "I_b", "0"),
            FormulaEvaluatePhase5.paramSpec("sharesPlanB", "S_b", "60"),
            FormulaEvaluatePhase5.paramSpec("preferredPlanB", "Pref_b", "0"),
        )

    @staticmethod
    def specCapitalApvScenario(n, *extra):
        return FormulaEvaluatePhase5.mergeSpec(
            n, True, False,
            FormulaEvaluatePhase5.concat(FormulaEvaluatePhase5.capitalParams(), extra),
            FormulaEvaluatePhase5.apvParams(),
        )

    @staticmethod
    def specCapitalApvMetrics(n):
        return FormulaEvaluatePhase5.mergeSpec(
            n, True, False,
            FormulaEvaluatePhase5.concat(
                FormulaEvaluatePhase5.capitalParams(),
                FormulaEvaluatePhase5.paramSpec("debt", "D", "400"),
            ),
            FormulaEvaluatePhase5.apvParams(),
        )

    @staticmethod
    def specPortfolio(n, *extra):
        return FormulaEvaluatePhase5.mergeSpec(n, False, False, FormulaEvaluatePhase5.portfolioParams(), extra)

    @staticmethod
    def specPortfolioRebalance(n):
        return FormulaEvaluatePhase5.mergeSpec(n, True, True, FormulaEvaluatePhase5.portfolioParams(), [])

    @staticmethod
    def specPortfolioReturnStress(n):
        return FormulaEvaluatePhase5.mergeSpecWithFlowDefaults(
            n, True, False, FormulaEvaluatePhase5.portfolioParams(),
            FormulaEvalFlowDefaults.RETURN_SHOCKS_TWO, "", [],
        )

    @staticmethod
    def specPortfolioFrontierSweep(n):
        return FormulaEvaluatePhase5.mergeSpecWithFlowDefaults(
            n, True, False, FormulaEvaluatePhase5.portfolioParams(),
            FormulaEvalFlowDefaults.TARGET_RETURNS_TWO, "", [],
        )

    @staticmethod
    def specLeveragePortfolio(n):
        return FormulaEvaluatePhase5.mergeSpec(
            n, False, False,
            FormulaEvaluatePhase5.concat(
                FormulaEvaluatePhase5.capitalParams(),
                FormulaEvaluatePhase5.portfolioParams(),
                FormulaEvaluatePhase5.paramSpec("currentDebt", "D_cur", "400"),
            ),
            [],
        )

    @staticmethod
    def specCombinedStress(n):
        return FormulaEvaluatePhase5.mergeSpecWithFlowDefaults(
            n, True, True,
            FormulaEvaluatePhase5.concat(
                FormulaEvaluatePhase5.capitalParams(),
                FormulaEvaluatePhase5.paramSpec("fixedDebt", "D_fix", "400"),
                FormulaEvaluatePhase5.paramSpec("baselineDebt", "D0", "400"),
                FormulaEvaluatePhase5.portfolioParams(),
            ),
            FormulaEvalFlowDefaults.EBIT_STRESS_THREE,
            FormulaEvalFlowDefaults.RETURN_SHOCKS_THREE,
            [],
        )
