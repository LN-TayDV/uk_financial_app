"""FormulaEvaluatePhase3 — Java port (auto-converted dispatch + specs)."""
from __future__ import annotations

from decimal import Decimal
from typing import List, Mapping

from func.dom.formula.banking.banking_metrics_formulas import BankingMetricsFormulas
from func.dom.formula.bond.bond_valuation_formulas import BondValuationFormulas
from func.dom.formula.core.additional_corporate_finance_formulas import AdditionalCorporateFinanceFormulas
from func.dom.formula.credit.credit_risk_formulas import CreditRiskFormulas
from func.dom.formula.esg.esg_carbon_formulas import EsgCarbonFormulas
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
from func.dom.formula.international.international_finance_formulas import InternationalFinanceFormulas
from func.dom.formula.lease.ifrs16_lease_formulas import Ifrs16LeaseFormulas
from func.dom.formula.leverage.capital_structure_formulas import CapitalStructureFormulas
from func.dom.formula.models.valuation_models_formulas import ValuationModelsFormulas
from func.dom.formula.options.options_formulas import OptionsFormulas
from func.dom.formula.portfolio.portfolio_management_formulas import PortfolioManagementFormulas
from func.dom.formula.ratio.financial_ratio_formulas import FinancialRatioFormulas
from func.dom.formula.risk.risk_return_formulas import RiskReturnFormulas
from func.dom.formula.simulation.monte_carlo_simulation_formulas import MonteCarloSimulationFormulas
from func.dom.formula.stock.stock_valuation_formulas import StockValuationFormulas
from func.dom.formula.structured.structured_product_formulas import StructuredProductFormulas
from func.dom.formula.tvm.time_value_of_money_formulas import TimeValueOfMoneyFormulas

p = FormulaEvaluateParams.p
periods = FormulaEvaluateParams.periods
requireFlows = FormulaEvaluateParams.requireFlows
requireFlows3 = FormulaEvaluateParams.requireFlows3
optional = FormulaEvaluateParams.optional


class FormulaEvaluatePhase3:
    @staticmethod
    def supports(formulaNumber: int) -> bool:
        return formulaNumber >= 206 and formulaNumber <= 405 and (formulaNumber < 250 or formulaNumber > 254)

    @staticmethod
    def evaluate(req: FormulaEvaluateRequest) -> FormulaEvaluateResponse:
        n = req.formulaNumber
        FormulaCatalog.validateNumber(n)
        if not FormulaEvaluatePhase3.supports(n):
            return FormulaEvaluateResponse.unsupported(n, FormulaUiPhase.P3.id())
        params = req.params
        result = FormulaEvaluatePhase3._dispatch(n, req, params)
        return FormulaEvaluateResponse.ok(n, FormulaUiPhase.P3.id(), result)

    @staticmethod
    def _dispatch(n: int, req: FormulaEvaluateRequest, params: Mapping[str, Decimal]) -> Decimal:
        match n:
            case 206:
                return PortfolioManagementFormulas.portfolioBeta(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 207:
                return PortfolioManagementFormulas.portfolioExpectedReturn(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 208:
                return PortfolioManagementFormulas.portfolioStdDev(p(params, "portfolioVariance"))
            case 209:
                return PortfolioManagementFormulas.capitalMarketLineReturn(
                    p(params, "riskFree"),
                    p(params, "marketReturn"),
                    p(params, "marketStdDev"),
                    p(params, "portfolioStdDev"))
            case 210:
                return PortfolioManagementFormulas.securityMarketLineReturn(
                    p(params, "riskFree"), p(params, "beta"), p(params, "marketReturn"))
            case 211:
                return PortfolioManagementFormulas.tangencyWeightAsset1(
                    p(params, "expectedReturn1"),
                    p(params, "expectedReturn2"),
                    p(params, "riskFree"),
                    p(params, "variance1"),
                    p(params, "variance2"),
                    p(params, "covariance12"))
            case 212:
                return PortfolioManagementFormulas.herfindahlIndex(requireFlows(req.cashFlows))
            case 213:
                return PortfolioManagementFormulas.effectiveNumberOfBets(p(params, "herfindahlIndex"))
            case 214:
                return PortfolioManagementFormulas.diversificationRatio(
                    requireFlows(req.cashFlows),
                    requireFlows(req.cashFlows2),
                    p(params, "portfolioStdDev"))
            case 215:
                return PortfolioManagementFormulas.rebalanceTradeAmount(
                    p(params, "targetWeight"),
                    p(params, "currentWeight"),
                    p(params, "portfolioValue"))
            case 216:
                return PortfolioManagementFormulas.riskContribution(
                    p(params, "weight"),
                    p(params, "covarianceWithPortfolio"),
                    p(params, "portfolioStdDev"))
            case 217:
                return PortfolioManagementFormulas.optimalPortfolioSharpe(
                    p(params, "portfolioReturn"),
                    p(params, "riskFree"),
                    p(params, "portfolioStdDev"))
            case 218:
                return PortfolioManagementFormulas.equityWeightForTargetBeta(
                    p(params, "targetBeta"),
                    p(params, "equityBeta"),
                    p(params, "bondBeta"))
            case 219:
                return PortfolioManagementFormulas.surplusOverLiabilities(
                    p(params, "assets"), p(params, "pvLiabilities"))
            case 220:
                return PortfolioManagementFormulas.durationGap(
                    p(params, "assetDuration"),
                    p(params, "liabilityDuration"),
                    p(params, "assetWeight"))
            case 221:
                return PortfolioManagementFormulas.portfolioValueAtRisk(
                    p(params, "portfolioValue"),
                    p(params, "portfolioReturn"),
                    p(params, "portfolioStdDev"),
                    p(params, "zScore"))
            case 222:
                return PortfolioManagementFormulas.maximumDrawdown(
                    p(params, "peakValue"), p(params, "troughValue"))
            case 223:
                return PortfolioManagementFormulas.downsideDeviation(
                    requireFlows(req.cashFlows), p(params, "minimumAcceptableReturn"))
            case 224:
                return PortfolioManagementFormulas.sortinoRatioComputed(
                    p(params, "portfolioReturn"),
                    p(params, "mar"),
                    requireFlows(req.cashFlows))
            case 225:
                return PortfolioManagementFormulas.impliedEquilibriumReturn(
                    p(params, "riskAversion"),
                    p(params, "covarianceWithMarket"),
                    p(params, "marketVariance"))
            case 226:
                return ValuationModelsFormulas.adjustedPresentValue(
                    p(params, "unleveredNpv"),
                    p(params, "pvTaxShields"),
                    p(params, "pvDistressCosts"))
            case 227:
                return ValuationModelsFormulas.unleveredFirmValue(
                    p(params, "unleveredCostOfCapital"), requireFlows(req.cashFlows))
            case 228:
                return ValuationModelsFormulas.waccEnterpriseValue(
                    p(params, "wacc"),
                    requireFlows(req.cashFlows),
                    p(params, "terminalValue"))
            case 229:
                return ValuationModelsFormulas.terminalValueExitMultiple(
                    p(params, "finalYearMetric"), p(params, "exitMultiple"))
            case 230:
                return ValuationModelsFormulas.twoStageDcfValue(
                    p(params, "discountRate"),
                    requireFlows(req.cashFlows),
                    p(params, "terminalFcff"),
                    p(params, "perpetualGrowth"))
            case 231:
                return ValuationModelsFormulas.modiglianiMillerValueWithTaxes(
                    p(params, "unleveredValue"), p(params, "taxRate"), p(params, "debt"))
            case 232:
                return ValuationModelsFormulas.hamadaReleverBeta(
                    p(params, "unleveredBeta"), p(params, "taxRate"), p(params, "debtToEquity"))
            case 233:
                return ValuationModelsFormulas.economicSpread(p(params, "roic"), p(params, "wacc"))
            case 234:
                return ValuationModelsFormulas.returnOnInvestedCapital(
                    p(params, "nopat"), p(params, "investedCapital"))
            case 235:
                return ValuationModelsFormulas.investedCapital(
                    p(params, "debt"), p(params, "equity"), p(params, "cash"))
            case 236:
                return ValuationModelsFormulas.altmanZScorePublic(
                    p(params, "workingCapitalToAssets"),
                    p(params, "retainedEarningsToAssets"),
                    p(params, "ebitToAssets"),
                    p(params, "marketEquityToLiabilities"),
                    p(params, "salesToAssets"))
            case 237:
                return ValuationModelsFormulas.epsAccretionDilutionPercent(
                    p(params, "proFormaEps"), p(params, "acquirerStandaloneEps"))
            case 238:
                return ValuationModelsFormulas.synergyNpv(
                    p(params, "pvSynergies"), p(params, "acquisitionPremium"))
            case 239:
                return ValuationModelsFormulas.lboMultipleOnInvestedCapital(
                    p(params, "exitEquity"), p(params, "equityInvested"))
            case 240:
                return ValuationModelsFormulas.realOptionExpansionValue(
                    p(params, "expansionNpv"), p(params, "successProbability"))
            case 241:
                return ValuationModelsFormulas.ddmTwoStageTerminalValue(
                    p(params, "dividendAtSwitch"),
                    p(params, "requiredReturn"),
                    p(params, "stableGrowth"))
            case 242:
                return ValuationModelsFormulas.flowToEquityNpv(
                    p(params, "costOfEquity"), requireFlows(req.cashFlows))
            case 243:
                return ValuationModelsFormulas.unleveredCostOfEquity(
                    p(params, "riskFree"), p(params, "unleveredBeta"), p(params, "marketReturn"))
            case 244:
                return ValuationModelsFormulas.taxAdjustedCostOfEquity(
                    p(params, "pretaxRequiredReturn"), p(params, "effectivePersonalTaxOnEquity"))
            case 245:
                return ValuationModelsFormulas.impliedCreditSpread(
                    p(params, "riskFree"), p(params, "yieldToMaturity"))
            case 246:
                return Ifrs16LeaseFormulas.leaseLiabilityPresentValue(
                    p(params, "incrementalBorrowingRate"), requireFlows(req.cashFlows))
            case 247:
                return Ifrs16LeaseFormulas.levelPaymentLeaseLiability(
                    p(params, "payment"),
                    p(params, "incrementalBorrowingRate"),
                    periods(params, "periods"))
            case 248:
                return Ifrs16LeaseFormulas.rightOfUseAssetAtCommencement(
                    p(params, "leaseLiability"),
                    p(params, "initialDirectCosts"),
                    p(params, "prepaidLeasePayments"),
                    p(params, "leaseIncentives"))
            case 249:
                return FormulaEvaluatePhase3.boolResult(Ifrs16LeaseFormulas.isShortTermLeaseExempt(
                    periods(params, "leaseTermMonths"),
                    periods(params, "shortTermThresholdMonths")))
            case 255:
                leasePayments = requireFlows(req.cashFlows)
                rate = p(params, "incrementalBorrowingRate")
                rouAsset = p(params, "rouAsset")
                openingLiability = Ifrs16LeaseFormulas.leaseLiabilityPresentValue(rate, leasePayments)
                schedule = Ifrs16LeaseFormulas.buildAmortizationSchedule(
                    openingLiability, rouAsset, rate, leasePayments)
                return Ifrs16LeaseFormulas.totalInterestExpense(schedule)
            case 256:
                return CreditRiskFormulas.altmanZScorePrivate(
                    p(params, "workingCapitalToAssets"),
                    p(params, "retainedEarningsToAssets"),
                    p(params, "ebitToAssets"),
                    p(params, "bookEquityToLiabilities"),
                    p(params, "salesToAssets"))
            case 257:
                return CreditRiskFormulas.altmanZScoreEmerging(
                    p(params, "workingCapitalToAssets"),
                    p(params, "retainedEarningsToAssets"),
                    p(params, "ebitToAssets"),
                    p(params, "bookEquityToLiabilities"))
            case 258:
                return CreditRiskFormulas.altmanZScorePublicManufacturing(
                    p(params, "workingCapitalToAssets"),
                    p(params, "retainedEarningsToAssets"),
                    p(params, "ebitToAssets"),
                    p(params, "marketEquityToLiabilities"),
                    p(params, "salesToAssets"))
            case 259:
                return FormulaEvaluatePhase3.boolResult(CreditRiskFormulas.isDistressZone(p(params, "zScore")))
            case 260:
                return CreditRiskFormulas.mertonDistanceToDefault(
                    p(params, "assetValue"),
                    p(params, "debtFaceValue"),
                    p(params, "assetVolatility"),
                    p(params, "riskFreeRate"),
                    p(params, "timeHorizonYears"))
            case 261:
                return CreditRiskFormulas.mertonDefaultProbability(p(params, "distanceToDefault"))
            case 262:
                return CreditRiskFormulas.expectedLoss(
                    p(params, "probabilityOfDefault"),
                    p(params, "lossGivenDefault"),
                    p(params, "exposureAtDefault"))
            case 263:
                return CreditRiskFormulas.creditValueAtRiskParametric(
                    p(params, "expectedLoss"),
                    p(params, "exposureVolatility"),
                    p(params, "zScore"))
            case 264:
                return CreditRiskFormulas.impliedProbabilityOfDefault(
                    p(params, "creditSpread"), p(params, "recoveryRate"))
            case 265:
                return CreditRiskFormulas.pitPdFromTtc(
                    p(params, "ttcPd"), p(params, "economicAdjustmentFactor"))
            case 266:
                return MonteCarloSimulationFormulas.geometricBrownianTerminalPrice(
                    p(params, "spot"),
                    p(params, "drift"),
                    p(params, "volatility"),
                    p(params, "timeHorizon"),
                    p(params, "standardNormalDraw"))
            case 267:
                return MonteCarloSimulationFormulas.monteCarloValueAtRisk(
                    p(params, "portfolioValue"),
                    p(params, "meanReturn"),
                    p(params, "volatility"),
                    p(params, "timeHorizon"),
                    optional(params, "confidenceLevel", FinanceMath.bd(0.95)),
                    optional(params, "simulations", FinanceMath.bd(1000)),
                    optional(params, "seed", FinanceMath.bd(42)).longValue())
            case 268:
                return MonteCarloSimulationFormulas.monteCarloExpectedShortfall(
                    p(params, "portfolioValue"),
                    p(params, "meanReturn"),
                    p(params, "volatility"),
                    p(params, "timeHorizon"),
                    optional(params, "confidenceLevel", FinanceMath.bd(0.95)),
                    optional(params, "simulations", FinanceMath.bd(1000)),
                    optional(params, "seed", FinanceMath.bd(42)).longValue())
            case 269:
                return MonteCarloSimulationFormulas.stressScenarioPnL(
                    p(params, "portfolioValue"), p(params, "scenarioReturnShock"))
            case 270:
                return MonteCarloSimulationFormulas.multiFactorStressPnL(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 271:
                return MonteCarloSimulationFormulas.reverseStressLossRatio(
                    p(params, "loss"), p(params, "regulatoryCapital"))
            case 272:
                return MonteCarloSimulationFormulas.boxMullerStandardNormal(
                    p(params, "uniform1"),
                    p(params, "uniform2"))
            case 273:
                return MonteCarloSimulationFormulas.cornishFisherQuantile(
                    p(params, "z"), p(params, "skewness"), p(params, "excessKurtosis"))
            case 274:
                return MonteCarloSimulationFormulas.durationGapStressLoss(
                    p(params, "modifiedDuration"),
                    p(params, "rateShock"),
                    p(params, "marketValue"))
            case 275:
                return MonteCarloSimulationFormulas.liquidityStressLoss(
                    p(params, "marketValue"), p(params, "additionalHaircut"))
            case 276:
                return BankingMetricsFormulas.netInterestMargin(
                    p(params, "interestIncome"),
                    p(params, "interestExpense"),
                    p(params, "averageEarningAssets"))
            case 277:
                return BankingMetricsFormulas.netInterestIncome(
                    p(params, "interestIncome"), p(params, "interestExpense"))
            case 278:
                return BankingMetricsFormulas.costToIncomeRatio(
                    p(params, "operatingCosts"), p(params, "operatingIncome"))
            case 279:
                return BankingMetricsFormulas.loanToDepositRatio(
                    p(params, "totalLoans"), p(params, "totalDeposits"))
            case 280:
                return BankingMetricsFormulas.liquidityCoverageRatio(
                    p(params, "highQualityLiquidAssets"), p(params, "netCashOutflows30Day"))
            case 281:
                return BankingMetricsFormulas.netStableFundingRatio(
                    p(params, "availableStableFunding"), p(params, "requiredStableFunding"))
            case 282:
                return BankingMetricsFormulas.tier1CapitalRatio(
                    p(params, "tier1Capital"), p(params, "riskWeightedAssets"))
            case 283:
                return BankingMetricsFormulas.cet1Ratio(
                    p(params, "cet1Capital"), p(params, "riskWeightedAssets"))
            case 284:
                return BankingMetricsFormulas.netCashOutflows30Day(
                    p(params, "totalCashOutflows"), p(params, "totalCashInflows"))
            case 285:
                return BankingMetricsFormulas.returnOnRiskWeightedAssets(
                    p(params, "netIncome"), p(params, "riskWeightedAssets"))
            case 286:
                return StructuredProductFormulas.weightedAverageCoupon(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 287:
                return StructuredProductFormulas.weightedAverageMaturity(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 288:
                return StructuredProductFormulas.poolFactor(
                    p(params, "currentBalance"), p(params, "originalBalance"))
            case 289:
                return StructuredProductFormulas.overcollateralizationRatio(
                    p(params, "collateralValue"), p(params, "trancheNotional"))
            case 290:
                return StructuredProductFormulas.subordinationCreditEnhancement(
                    p(params, "juniorTrancheBalance"), p(params, "totalPoolBalance"))
            case 291:
                return StructuredProductFormulas.firstLossAllocation(
                    p(params, "poolLoss"), p(params, "firstLossTrancheSize"))
            case 292:
                return StructuredProductFormulas.seniorTrancheLoss(
                    p(params, "poolLoss"), p(params, "subordinatedTrancheSize"))
            case 293:
                return StructuredProductFormulas.absYield(
                    p(params, "couponCashFlow"),
                    p(params, "principalAmortization"),
                    p(params, "tranchePrice"))
            case 294:
                return StructuredProductFormulas.cprFromSingleMonthlyMortality(
                    p(params, "singleMonthlyMortality"))
            case 295:
                return StructuredProductFormulas.annualizedDefaultRateFromMonthly(
                    p(params, "monthlyDefaultRate"))
            case 296:
                return EsgCarbonFormulas.carbonCost(
                    p(params, "emissionsTonnesCo2e"), p(params, "carbonPricePerTonne"))
            case 297:
                return EsgCarbonFormulas.carbonIntensity(
                    p(params, "emissionsTonnesCo2e"), p(params, "revenue"))
            case 298:
                return EsgCarbonFormulas.emissionsReductionValue(
                    p(params, "reducedEmissionsTonnes"), p(params, "carbonPricePerTonne"))
            case 299:
                return EsgCarbonFormulas.shadowCarbonCostNpv(
                    p(params, "annualEmissions"),
                    p(params, "carbonPrice"),
                    p(params, "discountRate"),
                    periods(params, "years"))
            case 300:
                return EsgCarbonFormulas.esgAdjustedDiscountRate(
                    p(params, "baseDiscountRate"), p(params, "esgPremium"))
            case 301:
                return EsgCarbonFormulas.greenCapexShare(
                    p(params, "greenCapex"), p(params, "totalCapex"))
            case 302:
                return EsgCarbonFormulas.transitionRiskExposure(
                    p(params, "emissionsTonnes"), p(params, "carbonPriceShock"))
            case 303:
                return EsgCarbonFormulas.physicalRiskProvision(
                    p(params, "expectedLoss"), p(params, "scenarioWeight"))
            case 304:
                return EsgCarbonFormulas.esgLinkedKpiPayout(
                    p(params, "basePayment"),
                    p(params, "sensitivity"),
                    p(params, "kpiOutperformance"))
            case 305:
                return EsgCarbonFormulas.carbonAdjustedProjectNpvPenalty(
                    p(params, "projectNpv"),
                    p(params, "lifetimeEmissions"),
                    p(params, "internalCarbonPrice"))
            case 306:
                return RiskReturnFormulas.arithmeticMeanReturn(requireFlows(req.cashFlows))
            case 307:
                return RiskReturnFormulas.geometricMeanReturn(requireFlows(req.cashFlows))
            case 308:
                return RiskReturnFormulas.harmonicMean(requireFlows(req.cashFlows))
            case 309:
                return RiskReturnFormulas.timeWeightedReturn(requireFlows(req.cashFlows))
            case 310:
                return RiskReturnFormulas.moneyWeightedReturn(requireFlows(req.cashFlows))
            case 311:
                return RiskReturnFormulas.roySafetyFirstRatio(
                    p(params, "expectedReturn"),
                    p(params, "thresholdReturn"),
                    p(params, "portfolioStdDev"))
            case 312:
                return RiskReturnFormulas.chebyshevMinimumPercentWithin(p(params, "k"))
            case 313:
                return RiskReturnFormulas.sampleVariance(requireFlows(req.cashFlows))
            case 314:
                return RiskReturnFormulas.sampleStandardDeviation(requireFlows(req.cashFlows))
            case 315:
                return RiskReturnFormulas.standardErrorOfMean(requireFlows(req.cashFlows))
            case 316:
                return RiskReturnFormulas.regressionSlope(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 317:
                return RiskReturnFormulas.regressionIntercept(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 318:
                return RiskReturnFormulas.rSquared(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 319:
                return RiskReturnFormulas.trackingError(requireFlows(req.cashFlows))
            case 320:
                return RiskReturnFormulas.twoAssetPortfolioVariance(
                    p(params, "weight1"),
                    p(params, "weight2"),
                    p(params, "variance1"),
                    p(params, "variance2"),
                    p(params, "covariance12"))
            case 321:
                return RiskReturnFormulas.twoAssetPortfolioStdDev(
                    p(params, "weight1"),
                    p(params, "weight2"),
                    p(params, "stdDev1"),
                    p(params, "stdDev2"),
                    p(params, "correlation"))
            case 322:
                return RiskReturnFormulas.globalMinimumVarianceWeightAsset1(
                    p(params, "variance1"), p(params, "variance2"), p(params, "covariance12"))
            case 323:
                return RiskReturnFormulas.treynorRatio(
                    p(params, "portfolioReturn"), p(params, "riskFree"), p(params, "portfolioBeta"))
            case 324:
                return RiskReturnFormulas.sortinoRatio(
                    p(params, "portfolioReturn"),
                    p(params, "minimumAcceptableReturn"),
                    p(params, "downsideDeviation"))
            case 325:
                return RiskReturnFormulas.informationRatio(
                    p(params, "portfolioReturn"),
                    p(params, "benchmarkReturn"),
                    p(params, "trackingError"))
            case 326:
                return RiskReturnFormulas.mSquared(
                    p(params, "portfolioReturn"),
                    p(params, "riskFree"),
                    p(params, "portfolioStdDev"),
                    p(params, "marketStdDev"))
            case 327:
                return RiskReturnFormulas.activeReturn(
                    p(params, "portfolioReturn"), p(params, "benchmarkReturn"))
            case 328:
                return RiskReturnFormulas.valueAtRiskParametric(
                    p(params, "meanReturn"), p(params, "stdDev"), p(params, "zScore"))
            case 329:
                return RiskReturnFormulas.expectedShortfallNormal(
                    p(params, "meanReturn"),
                    p(params, "stdDev"),
                    p(params, "zScore"),
                    p(params, "tailProbability"))
            case 330:
                return RiskReturnFormulas.appraisalRatio(
                    p(params, "alpha"), p(params, "trackingError"))
            case 331:
                return RiskReturnFormulas.implementationShortfall(
                    p(params, "paperPortfolioReturn"), p(params, "actualPortfolioReturn"))
            case 332:
                return RiskReturnFormulas.effectiveSpread(
                    p(params, "tradePrice"), p(params, "midQuote"))
            case 333:
                return RiskReturnFormulas.upMarketCaptureRatio(
                    p(params, "portfolioUpReturn"), p(params, "benchmarkUpReturn"))
            case 334:
                return RiskReturnFormulas.downMarketCaptureRatio(
                    p(params, "portfolioDownReturn"), p(params, "benchmarkDownReturn"))
            case 335:
                return RiskReturnFormulas.capitalAllocationLineReturn(
                    p(params, "riskFree"),
                    p(params, "portfolioReturn"),
                    p(params, "portfolioStdDev"),
                    p(params, "clientPortfolioStdDev"))
            case 336:
                return RiskReturnFormulas.liquidityAdjustedValue(
                    p(params, "marketValue"), p(params, "haircut"))
            case 337:
                return RiskReturnFormulas.leveredPortfolioReturn(
                    p(params, "portfolioReturn"), p(params, "riskFree"), p(params, "leverage"))
            case 338:
                return RiskReturnFormulas.weightDrift(
                    p(params, "currentWeight"), p(params, "targetWeight"))
            case 339:
                return BondValuationFormulas.approximatePercentPriceChange(
                    p(params, "modifiedDuration"),
                    p(params, "convexity"),
                    p(params, "yieldChange"))
            case 340:
                return BondValuationFormulas.moneyDuration(
                    p(params, "modifiedDuration"), p(params, "bondPrice"))
            case 341:
                return BondValuationFormulas.priceValueOfBasisPoint(p(params, "moneyDuration"))
            case 342:
                return BondValuationFormulas.onePeriodForwardRate(
                    p(params, "spotRate1"), p(params, "spotRate2"))
            case 343:
                return BondValuationFormulas.creditSpread(
                    p(params, "ytm"), p(params, "benchmarkYield"))
            case 344:
                return StockValuationFormulas.hModelPrice(
                    p(params, "dividend0"),
                    p(params, "requiredReturn"),
                    p(params, "longTermGrowth"),
                    p(params, "shortTermGrowth"),
                    p(params, "halfLifeYears"))
            case 345:
                return StockValuationFormulas.justifiedLeadingPe(
                    p(params, "retentionRatio"), p(params, "requiredReturn"), p(params, "growth"))
            case 346:
                return StockValuationFormulas.justifiedTrailingPe(
                    p(params, "retentionRatio"), p(params, "requiredReturn"), p(params, "growth"))
            case 347:
                return StockValuationFormulas.justifiedPriceToBook(
                    p(params, "roe"), p(params, "requiredReturn"), p(params, "growth"))
            case 348:
                return StockValuationFormulas.residualIncome(
                    p(params, "netIncome"),
                    p(params, "requiredReturn"),
                    p(params, "beginningBookValue"))
            case 349:
                return StockValuationFormulas.residualIncomeEquityValue(
                    p(params, "beginningBookValue"),
                    p(params, "requiredReturn"),
                    requireFlows(req.cashFlows))
            case 350:
                return FinancialRatioFormulas.altmanZScore(
                    p(params, "workingCapital"),
                    p(params, "retainedEarnings"),
                    p(params, "ebit"),
                    p(params, "marketValueEquity"),
                    p(params, "sales"),
                    p(params, "totalAssets"),
                    p(params, "totalLiabilities"))
            case 351:
                return FinancialRatioFormulas.accrualsRatio(
                    p(params, "netIncome"),
                    p(params, "cashFlowFromOperations"),
                    p(params, "averageTotalAssets"))
            case 352:
                return FinancialRatioFormulas.cashFlowToNetIncome(
                    p(params, "cashFlowFromOperations"), p(params, "netIncome"))
            case 353:
                return FinancialRatioFormulas.defensiveIntervalRatio(
                    p(params, "cash"),
                    p(params, "marketableSecurities"),
                    p(params, "accountsReceivable"),
                    p(params, "dailyCashOutflows"))
            case 354:
                return FinancialRatioFormulas.financialLeverage(
                    p(params, "averageTotalAssets"), p(params, "averageEquity"))
            case 355:
                return FinancialRatioFormulas.commonSizePercent(
                    p(params, "lineItem"), p(params, "base"))
            case 356:
                return FinancialRatioFormulas.taxBurden(p(params, "netIncome"), p(params, "ebt"))
            case 357:
                return FinancialRatioFormulas.interestBurden(p(params, "ebt"), p(params, "ebit"))
            case 358:
                return FinancialRatioFormulas.extendedDuPontRoe(
                    p(params, "taxBurden"),
                    p(params, "interestBurden"),
                    p(params, "ebitMargin"),
                    p(params, "assetTurnover"),
                    p(params, "financialLeverage"))
            case 359:
                return TimeValueOfMoneyFormulas.requiredReturnForGoal(
                    p(params, "presentValue"),
                    p(params, "futureGoal"),
                    periods(params, "periods"))
            case 360:
                return TimeValueOfMoneyFormulas.requiredPeriodicContribution(
                    p(params, "futureGoal"), p(params, "rate"), periods(params, "periods"))
            case 361:
                return TimeValueOfMoneyFormulas.sustainableWithdrawal(
                    p(params, "portfolioValue"), p(params, "rate"), periods(params, "periods"))
            case 362:
                return TimeValueOfMoneyFormulas.taxEquivalentYield(
                    p(params, "taxFreeYield"), p(params, "marginalTaxRate"))
            case 363:
                return TimeValueOfMoneyFormulas.afterTaxReturn(
                    p(params, "preTaxReturn"), p(params, "marginalTaxRate"))
            case 364:
                return OptionsFormulas.putCallParityCallPrice(
                    p(params, "putPrice"),
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    periods(params, "periods"))
            case 365:
                return OptionsFormulas.putCallParityPutPrice(
                    p(params, "callPrice"),
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    periods(params, "periods"))
            case 366:
                return OptionsFormulas.forwardPriceDiscrete(
                    p(params, "spot"), p(params, "riskFreeRate"), periods(params, "periods"))
            case 367:
                return OptionsFormulas.forwardPriceContinuous(
                    p(params, "spot"), p(params, "riskFreeRate"), p(params, "time"))
            case 368:
                return OptionsFormulas.blackScholesPut(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "timeToMaturity"),
                    p(params, "volatility"),
                    optional(params, "dividendYield", FinanceMath.bd(0)))
            case 369:
                return OptionsFormulas.callDelta(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "timeToMaturity"),
                    p(params, "volatility"),
                    optional(params, "dividendYield", FinanceMath.bd(0)))
            case 370:
                return OptionsFormulas.putDelta(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "timeToMaturity"),
                    p(params, "volatility"),
                    optional(params, "dividendYield", FinanceMath.bd(0)))
            case 371:
                return OptionsFormulas.gamma(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "timeToMaturity"),
                    p(params, "volatility"),
                    optional(params, "dividendYield", FinanceMath.bd(0)))
            case 372:
                return OptionsFormulas.vega(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "timeToMaturity"),
                    p(params, "volatility"),
                    optional(params, "dividendYield", FinanceMath.bd(0)))
            case 373:
                return OptionsFormulas.callTheta(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "timeToMaturity"),
                    p(params, "volatility"),
                    optional(params, "dividendYield", FinanceMath.bd(0)))
            case 374:
                return OptionsFormulas.callRho(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "timeToMaturity"),
                    p(params, "volatility"),
                    optional(params, "dividendYield", FinanceMath.bd(0)))
            case 375:
                return OptionsFormulas.putRho(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "timeToMaturity"),
                    p(params, "volatility"),
                    optional(params, "dividendYield", FinanceMath.bd(0)))
            case 376:
                return InternationalFinanceFormulas.gdpDeflator(
                    p(params, "nominalGdp"), p(params, "realGdp"))
            case 377:
                return InternationalFinanceFormulas.inflationRate(
                    p(params, "currentCpi"), p(params, "priorCpi"))
            case 378:
                return InternationalFinanceFormulas.moneyMultiplier(p(params, "reserveRequirementRatio"))
            case 379:
                return InternationalFinanceFormulas.priceElasticityOfDemand(
                    p(params, "percentChangeQuantity"), p(params, "percentChangePrice"))
            case 380:
                return InternationalFinanceFormulas.incomeElasticity(
                    p(params, "percentChangeQuantity"), p(params, "percentChangeIncome"))
            case 381:
                return InternationalFinanceFormulas.taylorRuleTargetRate(
                    p(params, "neutralRate"),
                    p(params, "currentInflation"),
                    p(params, "targetInflation"),
                    p(params, "outputGap"))
            case 382:
                return InternationalFinanceFormulas.unemploymentRate(
                    p(params, "unemployed"), p(params, "laborForce"))
            case 383:
                return InternationalFinanceFormulas.marginalPropensityToConsume(
                    p(params, "changeConsumption"), p(params, "changeIncome"))
            case 384:
                return InternationalFinanceFormulas.marginalPropensityToSave(p(params, "mpc"))
            case 385:
                return AdditionalCorporateFinanceFormulas.enterpriseValueFromFcff(
                    p(params, "wacc"),
                    requireFlows(req.cashFlows),
                    p(params, "terminalValue"))
            case 386:
                return AdditionalCorporateFinanceFormulas.equityValueFromFcfe(
                    p(params, "costOfEquity"), requireFlows(req.cashFlows))
            case 387:
                return AdditionalCorporateFinanceFormulas.gordonTerminalValue(
                    p(params, "fcffNextPeriod"), p(params, "wacc"), p(params, "perpetualGrowth"))
            case 388:
                return AdditionalCorporateFinanceFormulas.multiFactorExpectedReturn(
                    p(params, "riskFree"),
                    requireFlows(req.cashFlows),
                    requireFlows(req.cashFlows2))
            case 389:
                return AdditionalCorporateFinanceFormulas.residualIncomeTerminalValue(
                    p(params, "residualIncomeNextPeriod"),
                    p(params, "requiredReturn"),
                    p(params, "longTermGrowth"))
            case 390:
                return AdditionalCorporateFinanceFormulas.equityValueResidualIncomeWithTerminal(
                    p(params, "beginningBookValue"),
                    p(params, "requiredReturn"),
                    requireFlows(req.cashFlows),
                    p(params, "terminalValue"),
                    periods(params, "terminalPeriod"))
            case 391:
                return AdditionalCorporateFinanceFormulas.netOperatingIncome(
                    p(params, "revenue"), p(params, "operatingExpenses"))
            case 392:
                return AdditionalCorporateFinanceFormulas.capitalizationRate(
                    p(params, "noi"), p(params, "propertyValue"))
            case 393:
                return AdditionalCorporateFinanceFormulas.propertyValueFromCapRate(
                    p(params, "noi"), p(params, "capRate"))
            case 394:
                return CapitalStructureFormulas.degreeOfOperatingLeverageAtPoint(
                    p(params, "contributionMarginTotal"), p(params, "ebit"))
            case 395:
                return CapitalStructureFormulas.degreeOfFinancialLeverageAtPoint(
                    p(params, "ebit"), p(params, "interest"))
            case 396:
                return CapitalStructureFormulas.breakevenRevenue(
                    p(params, "fixedCost"), p(params, "variableCostRatio"))
            case 397:
                return CapitalStructureFormulas.debtToEbitda(
                    p(params, "totalDebt"), p(params, "ebitda"))
            case 398:
                return CapitalStructureFormulas.netDebtToEbitda(
                    p(params, "netDebt"), p(params, "ebitda"))
            case 399:
                return CapitalStructureFormulas.debtServiceCoverageRatio(
                    p(params, "ebitda"),
                    p(params, "capex"),
                    p(params, "interestPlusPrincipal"))
            case 400:
                return CapitalStructureFormulas.fixedChargeCoverageRatio(
                    p(params, "ebit"), p(params, "fixedCharges"), p(params, "interest"))
            case 401:
                return CapitalStructureFormulas.financialLeverage(
                    p(params, "totalAssets"), p(params, "equity"))
            case 402:
                return CapitalStructureFormulas.interestCoverageRatio(
                    p(params, "ebit"), p(params, "interest"))
            case 403:
                return CapitalStructureFormulas.combinedLeverageAtPoint(
                    p(params, "contributionMarginTotal"),
                    p(params, "ebit"),
                    p(params, "interest"))
            case 404:
                return CapitalStructureFormulas.epsWithDebt(
                    p(params, "ebit"),
                    p(params, "interest"),
                    p(params, "taxRate"),
                    p(params, "shares"))
            case 405:
                return CapitalStructureFormulas.epsWithoutDebt(
                    p(params, "ebit"), p(params, "taxRate"), p(params, "shares"))
            case _:
                raise FormulaErrors.unsupportedInPhase(3, n)

    @staticmethod
    def specs() -> List[FormulaEvalSpec]:
        return [FormulaEvaluatePhase3.specOf(n) for n in range(206, 405 + 1) if FormulaEvaluatePhase3.supports(n)]

    @staticmethod
    def specOf(n: int) -> FormulaEvalSpec:
        match n:
            case 206:
                return FormulaEvaluatePhase3.specTwoFlows(n, FormulaEvalFlowDefaults.WEIGHTS_TWO,
                                                          FormulaEvalFlowDefaults.BETAS_TWO)
            case 207:
                return FormulaEvaluatePhase3.specTwoFlows(n, FormulaEvalFlowDefaults.WEIGHTS_TWO,
                                                          FormulaEvalFlowDefaults.RETURNS_TWO)
            case 214:
                return FormulaEvaluatePhase3.specTwoFlows(
                    n,
                    FormulaEvalFlowDefaults.WEIGHTS_TWO,
                    FormulaEvalFlowDefaults.STDDEV_TWO,
                    FormulaEvaluatePhase3.paramSpec("portfolioStdDev", "ﾏパ", "0.15"))
            case 208:
                return FormulaEvaluatePhase3.spec(n, FormulaEvaluatePhase3.paramSpec("portfolioVariance", "ﾏパﾂｲ",
                                                                                     "0.0324"))
            case 209:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("marketReturn", "Rm", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("marketStdDev", "ﾏノ", "0.15"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioStdDev", "ﾏパ", "0.18"))
            case 210:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("beta", "ﾎｲ", "1.2"),
                                                  FormulaEvaluatePhase3.paramSpec("marketReturn", "Rm", "0.10"))
            case 211:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("expectedReturn1", "E(R1)", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("expectedReturn2", "E(R2)", "0.08"),
                                                  FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("variance1", "ﾏδｲ", "0.04"),
                                                  FormulaEvaluatePhase3.paramSpec("variance2", "ﾏδｲ", "0.09"),
                                                  FormulaEvaluatePhase3.paramSpec("covariance12", "Cov12", "0.006"))
            case 212:
                return FormulaEvaluatePhase3.specFlows(n)
            case 213:
                return FormulaEvaluatePhase3.spec(n, FormulaEvaluatePhase3.paramSpec("herfindahlIndex", "HHI", "0.35"))
            case 215:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("targetWeight", "Target", "0.60"),
                                                  FormulaEvaluatePhase3.paramSpec("currentWeight", "Current", "0.55"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioValue", "PV", "1000000"))
            case 216:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("weight", "W", "0.40"),
                                                  FormulaEvaluatePhase3.paramSpec("covarianceWithPortfolio", "Cov(i,p)",
                                                                                  "0.002"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioStdDev", "ﾏパ", "0.18"))
            case 217:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioReturn", "Rp", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioStdDev", "ﾏパ", "0.18"))
            case 218:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("targetBeta", "ﾎｲ*", "1.0"),
                                                  FormulaEvaluatePhase3.paramSpec("equityBeta", "ﾎｲe", "1.2"),
                                                  FormulaEvaluatePhase3.paramSpec("bondBeta", "ﾎｲb", "0.2"))
            case 219:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("assets", "Assets", "500"),
                                                  FormulaEvaluatePhase3.paramSpec("pvLiabilities", "PV(Liab)", "420"))
            case 220:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("assetDuration", "D_A", "5.0"),
                                                  FormulaEvaluatePhase3.paramSpec("liabilityDuration", "D_L", "4.5"),
                                                  FormulaEvaluatePhase3.paramSpec("assetWeight", "W_A", "1.1"))
            case 221:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioValue", "PV", "1000000"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioReturn", "Rp", "0.08"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioStdDev", "ﾏパ", "0.15"),
                                                  FormulaEvaluatePhase3.paramSpec("zScore", "z", "1.645"))
            case 222:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("peakValue", "Peak", "120"),
                                                  FormulaEvaluatePhase3.paramSpec("troughValue", "Trough", "90"))
            case 223:
                return FormulaEvaluatePhase3.specFlows(n,
                                                       FormulaEvaluatePhase3.paramSpec("minimumAcceptableReturn", "MAR",
                                                                                       "0.05"))
            case 224:
                return FormulaEvaluatePhase3.specFlows(n,
                                                       FormulaEvaluatePhase3.paramSpec("portfolioReturn", "Rp", "0.10"),
                                                       FormulaEvaluatePhase3.paramSpec("mar", "MAR", "0.05"))
            case 225:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("riskAversion", "ﾎｴ", "3.0"),
                                                  FormulaEvaluatePhase3.paramSpec("covarianceWithMarket", "Cov",
                                                                                  "0.0015"),
                                                  FormulaEvaluatePhase3.paramSpec("marketVariance", "Var(Rm)",
                                                                                  "0.0225"))
            case 226:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("unleveredNpv", "NPV(U)", "800"),
                                                  FormulaEvaluatePhase3.paramSpec("pvTaxShields", "PV(TS)", "75"),
                                                  FormulaEvaluatePhase3.paramSpec("pvDistressCosts", "PV(DC)", "20"))
            case 227:
                return FormulaEvaluatePhase3.specFlows(n,
                                                       FormulaEvaluatePhase3.paramSpec("unleveredCostOfCapital", "Ku",
                                                                                       "0.10"))
            case 242 | 386:
                return FormulaEvaluatePhase3.specFlows(n, FormulaEvaluatePhase3.paramSpec("costOfEquity", "Re", "0.12"))
            case 228 | 385:
                return FormulaEvaluatePhase3.specFlows(n,
                                                       FormulaEvaluatePhase3.paramSpec("wacc", "WACC", "0.10"),
                                                       FormulaEvaluatePhase3.paramSpec("terminalValue", "TV", "500"))
            case 229:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("finalYearMetric", "Metric", "100"),
                                                  FormulaEvaluatePhase3.paramSpec("exitMultiple", "Multiple", "8"))
            case 230:
                return FormulaEvaluatePhase3.specFlows(n,
                                                       FormulaEvaluatePhase3.paramSpec("discountRate", "r", "0.10"),
                                                       FormulaEvaluatePhase3.paramSpec("terminalFcff", "FCFF_T", "120"),
                                                       FormulaEvaluatePhase3.paramSpec("perpetualGrowth", "g", "0.03"))
            case 231:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("unleveredValue", "VU", "900"),
                                                  FormulaEvaluatePhase3.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase3.paramSpec("debt", "D", "300"))
            case 232:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("unleveredBeta", "ﾎｲU", "1.1"),
                                                  FormulaEvaluatePhase3.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase3.paramSpec("debtToEquity", "D/E", "0.5"))
            case 233:
                return FormulaEvaluatePhase3.spec(n, FormulaEvaluatePhase3.paramSpec("roic", "ROIC", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("wacc", "WACC", "0.10"))
            case 234:
                return FormulaEvaluatePhase3.spec(n, FormulaEvaluatePhase3.paramSpec("nopat", "NOPAT", "112.5"),
                                                  FormulaEvaluatePhase3.paramSpec("investedCapital", "IC", "1000"))
            case 235:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("debt", "Debt", "300"),
                                                  FormulaEvaluatePhase3.paramSpec("equity", "Equity", "400"),
                                                  FormulaEvaluatePhase3.paramSpec("cash", "Cash", "100"))
            case 236 | 258:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("workingCapitalToAssets", "WC/TA",
                                                                                  "0.15"),
                                                  FormulaEvaluatePhase3.paramSpec("retainedEarningsToAssets", "RE/TA",
                                                                                  "0.25"),
                                                  FormulaEvaluatePhase3.paramSpec("ebitToAssets", "EBIT/TA", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("marketEquityToLiabilities", "MVE/TL",
                                                                                  "1.5"),
                                                  FormulaEvaluatePhase3.paramSpec("salesToAssets", "S/TA", "1.2"))
            case 237:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("proFormaEps", "Pro forma EPS",
                                                                                  "2.20"),
                                                  FormulaEvaluatePhase3.paramSpec("acquirerStandaloneEps",
                                                                                  "Standalone EPS", "2.00"))
            case 238:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("pvSynergies", "PV synergies", "150"),
                                                  FormulaEvaluatePhase3.paramSpec("acquisitionPremium", "Premium",
                                                                                  "80"))
            case 239:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("exitEquity", "Exit equity", "500"),
                                                  FormulaEvaluatePhase3.paramSpec("equityInvested", "Equity invested",
                                                                                  "200"))
            case 240:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("expansionNpv", "NPV", "50"),
                                                  FormulaEvaluatePhase3.paramSpec("successProbability", "Prob", "0.70"))
            case 241:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("dividendAtSwitch", "D*", "2.5"),
                                                  FormulaEvaluatePhase3.paramSpec("requiredReturn", "r", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("stableGrowth", "g", "0.04"))
            case 243:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("unleveredBeta", "ﾎｲU", "1.0"),
                                                  FormulaEvaluatePhase3.paramSpec("marketReturn", "Rm", "0.10"))
            case 244:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("pretaxRequiredReturn", "Pre-tax r",
                                                                                  "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("effectivePersonalTaxOnEquity", "Te",
                                                                                  "0.20"))
            case 245:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("yieldToMaturity", "YTM", "0.07"))
            case 246:
                return FormulaEvaluatePhase3.specFlows(n, FormulaEvaluatePhase3.paramSpec("incrementalBorrowingRate",
                                                                                          "IBR", "0.05"))
            case 247:
                return FormulaEvaluatePhase3.specPeriods(n, "periods", "5",
                                                         FormulaEvaluatePhase3.paramSpec("payment", "Payment", "10000"),
                                                         FormulaEvaluatePhase3.paramSpec("incrementalBorrowingRate",
                                                                                         "IBR", "0.05"))
            case 248:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("leaseLiability", "Liability",
                                                                                  "45000"),
                                                  FormulaEvaluatePhase3.paramSpec("initialDirectCosts", "IDC", "500"),
                                                  FormulaEvaluatePhase3.paramSpec("prepaidLeasePayments", "Prepaid",
                                                                                  "0"),
                                                  FormulaEvaluatePhase3.paramSpec("leaseIncentives", "Incentives",
                                                                                  "1000"))
            case 249:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("leaseTermMonths", "Lease months",
                                                                                  "11"),
                                                  FormulaEvaluatePhase3.paramSpec("shortTermThresholdMonths",
                                                                                  "Threshold", "12"))
            case 255:
                return FormulaEvaluatePhase3.specFlows(n,
                                                       FormulaEvaluatePhase3.paramSpec("incrementalBorrowingRate",
                                                                                       "IBR", "0.05"),
                                                       FormulaEvaluatePhase3.paramSpec("rouAsset", "ROU asset",
                                                                                       "45000"))
            case 256:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("workingCapitalToAssets", "WC/TA",
                                                                                  "0.15"),
                                                  FormulaEvaluatePhase3.paramSpec("retainedEarningsToAssets", "RE/TA",
                                                                                  "0.25"),
                                                  FormulaEvaluatePhase3.paramSpec("ebitToAssets", "EBIT/TA", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("bookEquityToLiabilities", "BE/TL",
                                                                                  "0.8"),
                                                  FormulaEvaluatePhase3.paramSpec("salesToAssets", "S/TA", "1.2"))
            case 257:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("workingCapitalToAssets", "WC/TA",
                                                                                  "0.15"),
                                                  FormulaEvaluatePhase3.paramSpec("retainedEarningsToAssets", "RE/TA",
                                                                                  "0.25"),
                                                  FormulaEvaluatePhase3.paramSpec("ebitToAssets", "EBIT/TA", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("bookEquityToLiabilities", "BE/TL",
                                                                                  "0.8"))
            case 259:
                return FormulaEvaluatePhase3.spec(n, FormulaEvaluatePhase3.paramSpec("zScore", "Z", "1.50"))
            case 260:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("assetValue", "V_A", "1000"),
                                                  FormulaEvaluatePhase3.paramSpec("debtFaceValue", "D", "600"),
                                                  FormulaEvaluatePhase3.paramSpec("assetVolatility", "ﾏダA", "0.25"),
                                                  FormulaEvaluatePhase3.paramSpec("riskFreeRate", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("timeHorizonYears", "T", "1"))
            case 261:
                return FormulaEvaluatePhase3.spec(n, FormulaEvaluatePhase3.paramSpec("distanceToDefault", "DD", "2.0"))
            case 262:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("probabilityOfDefault", "PD", "0.02"),
                                                  FormulaEvaluatePhase3.paramSpec("lossGivenDefault", "LGD", "0.45"),
                                                  FormulaEvaluatePhase3.paramSpec("exposureAtDefault", "EAD",
                                                                                  "1000000"))
            case 263:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("expectedLoss", "EL", "9000"),
                                                  FormulaEvaluatePhase3.paramSpec("exposureVolatility", "ﾏウAD)",
                                                                                  "50000"),
                                                  FormulaEvaluatePhase3.paramSpec("zScore", "z", "1.645"))
            case 264:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("creditSpread", "Spread", "0.015"),
                                                  FormulaEvaluatePhase3.paramSpec("recoveryRate", "R", "0.40"))
            case 265:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("ttcPd", "TTC PD", "0.02"),
                                                  FormulaEvaluatePhase3.paramSpec("economicAdjustmentFactor", "Adj",
                                                                                  "1.2"))
            case 266:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("spot", "S0", "100"),
                                                  FormulaEvaluatePhase3.paramSpec("drift", "ﾎｼ", "0.08"),
                                                  FormulaEvaluatePhase3.paramSpec("volatility", "param", "0.20"),
                                                  FormulaEvaluatePhase3.paramSpec("timeHorizon", "T", "1"),
                                                  FormulaEvaluatePhase3.paramSpec("standardNormalDraw", "Z", "0"))
            case 267 | 268:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioValue", "PV", "1000000"),
                                                  FormulaEvaluatePhase3.paramSpec("meanReturn", "ﾎｼ", "0.08"),
                                                  FormulaEvaluatePhase3.paramSpec("volatility", "param", "0.20"),
                                                  FormulaEvaluatePhase3.paramSpec("timeHorizon", "T", "1"),
                                                  FormulaEvaluatePhase3.paramSpec("confidenceLevel", "CL", "0.95"),
                                                  FormulaEvaluatePhase3.paramSpec("simulations", "N", "1000"),
                                                  FormulaEvaluatePhase3.paramSpec("seed", "Seed", "42"))
            case 269:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioValue", "PV", "1000000"),
                                                  FormulaEvaluatePhase3.paramSpec("scenarioReturnShock", "Shock",
                                                                                  "-0.10"))
            case 270:
                return FormulaEvaluatePhase3.specTwoFlows(n, FormulaEvalFlowDefaults.SENSITIVITIES_TWO,
                                                          FormulaEvalFlowDefaults.SHOCKS_TWO)
            case 271:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("loss", "Loss", "500000"),
                                                  FormulaEvaluatePhase3.paramSpec("regulatoryCapital", "Capital",
                                                                                  "2000000"))
            case 272:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("uniform1", "U1", "0.5"),
                                                  FormulaEvaluatePhase3.paramSpec("uniform2", "U2", "0.3"))
            case 273:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("z", "z", "1.645"),
                                                  FormulaEvaluatePhase3.paramSpec("skewness", "Skew", "0"),
                                                  FormulaEvaluatePhase3.paramSpec("excessKurtosis", "Kurt", "0"))
            case 274:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("modifiedDuration", "ModDur", "5"),
                                                  FormulaEvaluatePhase3.paramSpec("rateShock", "ﾎ輩", "0.01"),
                                                  FormulaEvaluatePhase3.paramSpec("marketValue", "MV", "1000000"))
            case 275:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("marketValue", "MV", "500000"),
                                                  FormulaEvaluatePhase3.paramSpec("additionalHaircut", "Haircut",
                                                                                  "0.10"))
            case 276:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("interestIncome", "II", "120"),
                                                  FormulaEvaluatePhase3.paramSpec("interestExpense", "IE", "60"),
                                                  FormulaEvaluatePhase3.paramSpec("averageEarningAssets", "Avg assets",
                                                                                  "2000"))
            case 277:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("interestIncome", "II", "120"),
                                                  FormulaEvaluatePhase3.paramSpec("interestExpense", "IE", "60"))
            case 278:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("operatingCosts", "Costs", "400"),
                                                  FormulaEvaluatePhase3.paramSpec("operatingIncome", "Income", "600"))
            case 279:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("totalLoans", "Loans", "1500"),
                                                  FormulaEvaluatePhase3.paramSpec("totalDeposits", "Deposits", "1800"))
            case 280:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("highQualityLiquidAssets", "HQLA",
                                                                                  "300"),
                                                  FormulaEvaluatePhase3.paramSpec("netCashOutflows30Day",
                                                                                  "Net outflows", "250"))
            case 281:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("availableStableFunding", "ASF",
                                                                                  "1600"),
                                                  FormulaEvaluatePhase3.paramSpec("requiredStableFunding", "RSF",
                                                                                  "1500"))
            case 282:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("tier1Capital", "Tier 1", "150"),
                                                  FormulaEvaluatePhase3.paramSpec("riskWeightedAssets", "RWA", "1200"))
            case 283:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("cet1Capital", "CET1", "140"),
                                                  FormulaEvaluatePhase3.paramSpec("riskWeightedAssets", "RWA", "1200"))
            case 285:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("netIncome", "NI", "80"),
                                                  FormulaEvaluatePhase3.paramSpec("riskWeightedAssets", "RWA", "1200"))
            case 284:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("totalCashOutflows", "Outflows",
                                                                                  "300"),
                                                  FormulaEvaluatePhase3.paramSpec("totalCashInflows", "Inflows", "100"))
            case 286:
                return FormulaEvaluatePhase3.specTwoFlows(n, FormulaEvalFlowDefaults.WEIGHTS_THREE,
                                                          FormulaEvalFlowDefaults.COUPONS_THREE)
            case 287:
                return FormulaEvaluatePhase3.specTwoFlows(n, FormulaEvalFlowDefaults.WEIGHTS_THREE,
                                                          FormulaEvalFlowDefaults.MATURITIES_THREE)
            case 288:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("currentBalance", "Current", "800"),
                                                  FormulaEvaluatePhase3.paramSpec("originalBalance", "Original",
                                                                                  "1000"))
            case 289:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("collateralValue", "Collateral",
                                                                                  "1100"),
                                                  FormulaEvaluatePhase3.paramSpec("trancheNotional", "Tranche", "1000"))
            case 290:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("juniorTrancheBalance", "Junior",
                                                                                  "100"),
                                                  FormulaEvaluatePhase3.paramSpec("totalPoolBalance", "Pool", "1000"))
            case 291:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("poolLoss", "Loss", "50"),
                                                  FormulaEvaluatePhase3.paramSpec("firstLossTrancheSize", "First loss",
                                                                                  "30"))
            case 292:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("poolLoss", "Loss", "50"),
                                                  FormulaEvaluatePhase3.paramSpec("subordinatedTrancheSize", "Sub",
                                                                                  "40"))
            case 293:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("couponCashFlow", "Coupon", "40"),
                                                  FormulaEvaluatePhase3.paramSpec("principalAmortization", "Principal",
                                                                                  "10"),
                                                  FormulaEvaluatePhase3.paramSpec("tranchePrice", "Price", "98"))
            case 294:
                return FormulaEvaluatePhase3.spec(n, FormulaEvaluatePhase3.paramSpec("singleMonthlyMortality", "SMM",
                                                                                     "0.005"))
            case 295:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("monthlyDefaultRate", "MDR", "0.002"))
            case 296:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("emissionsTonnesCo2e", "Emissions",
                                                                                  "1000"),
                                                  FormulaEvaluatePhase3.paramSpec("carbonPricePerTonne", "Price/t",
                                                                                  "50"))
            case 297:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("emissionsTonnesCo2e", "Emissions",
                                                                                  "1000"),
                                                  FormulaEvaluatePhase3.paramSpec("revenue", "Revenue", "5000000"))
            case 298:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("reducedEmissionsTonnes", "Reduced",
                                                                                  "200"),
                                                  FormulaEvaluatePhase3.paramSpec("carbonPricePerTonne", "Price/t",
                                                                                  "50"))
            case 299:
                return FormulaEvaluatePhase3.specPeriods(n, "years", "10",
                                                         FormulaEvaluatePhase3.paramSpec("annualEmissions",
                                                                                         "Emissions/yr", "1000"),
                                                         FormulaEvaluatePhase3.paramSpec("carbonPrice", "Price", "50"),
                                                         FormulaEvaluatePhase3.paramSpec("discountRate", "r", "0.08"))
            case 300:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("baseDiscountRate", "Base r", "0.08"),
                                                  FormulaEvaluatePhase3.paramSpec("esgPremium", "ESG prem", "0.005"))
            case 301:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("greenCapex", "Green", "30"),
                                                  FormulaEvaluatePhase3.paramSpec("totalCapex", "Total", "100"))
            case 302:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("emissionsTonnes", "Emissions",
                                                                                  "1000"),
                                                  FormulaEvaluatePhase3.paramSpec("carbonPriceShock", "Shock", "20"))
            case 303:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("expectedLoss", "EL", "10"),
                                                  FormulaEvaluatePhase3.paramSpec("scenarioWeight", "Weight", "0.3"))
            case 304:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("basePayment", "Base", "100"),
                                                  FormulaEvaluatePhase3.paramSpec("sensitivity", "k", "0.5"),
                                                  FormulaEvaluatePhase3.paramSpec("kpiOutperformance", "Outperf",
                                                                                  "0.10"))
            case 305:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("projectNpv", "NPV", "500"),
                                                  FormulaEvaluatePhase3.paramSpec("lifetimeEmissions", "Emissions",
                                                                                  "5000"),
                                                  FormulaEvaluatePhase3.paramSpec("internalCarbonPrice", "ICP", "40"))
            case 306 | 308 | 309 | 310 | 313 | 314 | 315 | 319:
                return FormulaEvaluatePhase3.specFlows(n)
            case 307:
                return FormulaEvaluatePhase3.specFlowsWithDefault(n, FormulaEvalFlowDefaults.POSITIVE_GROSS_RETURNS)
            case 311:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("expectedReturn", "E(R)", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("thresholdReturn", "RL", "0.05"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioStdDev", "ﾏパ", "0.15"))
            case 312:
                return FormulaEvaluatePhase3.spec(n, FormulaEvaluatePhase3.paramSpec("k", "k", "2"))
            case 316 | 317 | 318:
                return FormulaEvaluatePhase3.specTwoFlows(n, FormulaEvalFlowDefaults.REGRESSION_X,
                                                          FormulaEvalFlowDefaults.REGRESSION_Y)
            case 320:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("weight1", "W1", "0.6"),
                                                  FormulaEvaluatePhase3.paramSpec("weight2", "W2", "0.4"),
                                                  FormulaEvaluatePhase3.paramSpec("variance1", "ﾏδｲ", "0.04"),
                                                  FormulaEvaluatePhase3.paramSpec("variance2", "ﾏδｲ", "0.09"),
                                                  FormulaEvaluatePhase3.paramSpec("covariance12", "Cov12", "0.006"))
            case 321:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("weight1", "W1", "0.6"),
                                                  FormulaEvaluatePhase3.paramSpec("weight2", "W2", "0.4"),
                                                  FormulaEvaluatePhase3.paramSpec("stdDev1", "param", "0.20"),
                                                  FormulaEvaluatePhase3.paramSpec("stdDev2", "param", "0.30"),
                                                  FormulaEvaluatePhase3.paramSpec("correlation", "param", "0.3"))
            case 322:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("variance1", "ﾏδｲ", "0.04"),
                                                  FormulaEvaluatePhase3.paramSpec("variance2", "ﾏδｲ", "0.09"),
                                                  FormulaEvaluatePhase3.paramSpec("covariance12", "Cov12", "0.006"))
            case 323:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioReturn", "Rp", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioBeta", "ﾎｲp", "1.1"))
            case 324:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioReturn", "Rp", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("minimumAcceptableReturn", "MAR",
                                                                                  "0.05"),
                                                  FormulaEvaluatePhase3.paramSpec("downsideDeviation", "DD", "0.08"))
            case 325:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioReturn", "Rp", "0.11"),
                                                  FormulaEvaluatePhase3.paramSpec("benchmarkReturn", "Rb", "0.09"),
                                                  FormulaEvaluatePhase3.paramSpec("trackingError", "TE", "0.04"))
            case 326:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioReturn", "Rp", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioStdDev", "ﾏパ", "0.18"),
                                                  FormulaEvaluatePhase3.paramSpec("marketStdDev", "ﾏノ", "0.15"))
            case 327:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioReturn", "Rp", "0.11"),
                                                  FormulaEvaluatePhase3.paramSpec("benchmarkReturn", "Rb", "0.09"))
            case 328:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("meanReturn", "ﾎｼ", "0.08"),
                                                  FormulaEvaluatePhase3.paramSpec("stdDev", "param", "0.15"),
                                                  FormulaEvaluatePhase3.paramSpec("zScore", "z", "1.645"))
            case 329:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("meanReturn", "ﾎｼ", "0.08"),
                                                  FormulaEvaluatePhase3.paramSpec("stdDev", "param", "0.15"),
                                                  FormulaEvaluatePhase3.paramSpec("zScore", "z", "1.645"),
                                                  FormulaEvaluatePhase3.paramSpec("tailProbability", "Tail p", "0.05"))
            case 330:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("alpha", "ﾎｱ", "0.02"),
                                                  FormulaEvaluatePhase3.paramSpec("trackingError", "TE", "0.04"))
            case 331:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("paperPortfolioReturn", "Paper",
                                                                                  "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("actualPortfolioReturn", "Actual",
                                                                                  "0.095"))
            case 332:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("tradePrice", "Trade", "50.05"),
                                                  FormulaEvaluatePhase3.paramSpec("midQuote", "Mid", "50.00"))
            case 333:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioUpReturn", "Rp up", "0.15"),
                                                  FormulaEvaluatePhase3.paramSpec("benchmarkUpReturn", "Rb up", "0.12"))
            case 334:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioDownReturn", "Rp down",
                                                                                  "-0.08"),
                                                  FormulaEvaluatePhase3.paramSpec("benchmarkDownReturn", "Rb down",
                                                                                  "-0.10"))
            case 335:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioReturn", "Rp", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("portfolioStdDev", "ﾏパ", "0.18"),
                                                  FormulaEvaluatePhase3.paramSpec("clientPortfolioStdDev", "ﾏツ",
                                                                                  "0.12"))
            case 336:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("marketValue", "MV", "1000000"),
                                                  FormulaEvaluatePhase3.paramSpec("haircut", "Haircut", "0.15"))
            case 337:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("portfolioReturn", "Rp", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("leverage", "L", "1.5"))
            case 338:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("currentWeight", "Current", "0.55"),
                                                  FormulaEvaluatePhase3.paramSpec("targetWeight", "Target", "0.60"))
            case 339:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("modifiedDuration", "ModDur", "6"),
                                                  FormulaEvaluatePhase3.paramSpec("convexity", "C", "40"),
                                                  FormulaEvaluatePhase3.paramSpec("yieldChange", "ﾎ輩", "0.01"))
            case 340:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("modifiedDuration", "ModDur", "6"),
                                                  FormulaEvaluatePhase3.paramSpec("bondPrice", "Price", "950"))
            case 341:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("moneyDuration", "Money dur", "5700"))
            case 342:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("spotRate1", "s1", "0.04"),
                                                  FormulaEvaluatePhase3.paramSpec("spotRate2", "s2", "0.045"))
            case 343:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("ytm", "YTM", "0.07"),
                                                  FormulaEvaluatePhase3.paramSpec("benchmarkYield", "Bench", "0.04"))
            case 344:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("dividend0", "D0", "2"),
                                                  FormulaEvaluatePhase3.paramSpec("requiredReturn", "r", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("longTermGrowth", "gL", "0.04"),
                                                  FormulaEvaluatePhase3.paramSpec("shortTermGrowth", "gS", "0.08"),
                                                  FormulaEvaluatePhase3.paramSpec("halfLifeYears", "H", "5"))
            case 345 | 346:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("retentionRatio", "b", "0.60"),
                                                  FormulaEvaluatePhase3.paramSpec("requiredReturn", "r", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("growth", "g", "0.04"))
            case 347:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("roe", "ROE", "0.15"),
                                                  FormulaEvaluatePhase3.paramSpec("requiredReturn", "r", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("growth", "g", "0.04"))
            case 348:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("netIncome", "NI", "80"),
                                                  FormulaEvaluatePhase3.paramSpec("requiredReturn", "r", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("beginningBookValue", "BV0", "500"))
            case 349:
                return FormulaEvaluatePhase3.specFlows(n,
                                                       FormulaEvaluatePhase3.paramSpec("beginningBookValue", "BV0",
                                                                                       "500"),
                                                       FormulaEvaluatePhase3.paramSpec("requiredReturn", "r", "0.10"))
            case 350:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("workingCapital", "WC", "120"),
                                                  FormulaEvaluatePhase3.paramSpec("retainedEarnings", "RE", "200"),
                                                  FormulaEvaluatePhase3.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase3.paramSpec("marketValueEquity", "MVE", "500"),
                                                  FormulaEvaluatePhase3.paramSpec("sales", "Sales", "1000"),
                                                  FormulaEvaluatePhase3.paramSpec("totalAssets", "TA", "800"),
                                                  FormulaEvaluatePhase3.paramSpec("totalLiabilities", "TL", "400"))
            case 351:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("netIncome", "NI", "80"),
                                                  FormulaEvaluatePhase3.paramSpec("cashFlowFromOperations", "CFO",
                                                                                  "95"),
                                                  FormulaEvaluatePhase3.paramSpec("averageTotalAssets", "Avg TA",
                                                                                  "750"))
            case 352:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("cashFlowFromOperations", "CFO",
                                                                                  "95"),
                                                  FormulaEvaluatePhase3.paramSpec("netIncome", "NI", "80"))
            case 353:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("cash", "Cash", "100"),
                                                  FormulaEvaluatePhase3.paramSpec("marketableSecurities", "MS", "50"),
                                                  FormulaEvaluatePhase3.paramSpec("accountsReceivable", "AR", "80"),
                                                  FormulaEvaluatePhase3.paramSpec("dailyCashOutflows", "Daily out",
                                                                                  "10"))
            case 354:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("averageTotalAssets", "Avg TA",
                                                                                  "750"),
                                                  FormulaEvaluatePhase3.paramSpec("averageEquity", "Avg Eq", "400"))
            case 355:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("lineItem", "Line", "150"),
                                                  FormulaEvaluatePhase3.paramSpec("base", "Base", "1000"))
            case 356:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("netIncome", "NI", "80"),
                                                  FormulaEvaluatePhase3.paramSpec("ebt", "EBT", "100"))
            case 357:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("ebt", "EBT", "100"),
                                                  FormulaEvaluatePhase3.paramSpec("ebit", "EBIT", "120"))
            case 358:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("taxBurden", "Tax bur", "0.80"),
                                                  FormulaEvaluatePhase3.paramSpec("interestBurden", "Int bur", "0.83"),
                                                  FormulaEvaluatePhase3.paramSpec("ebitMargin", "EBIT mgn", "0.12"),
                                                  FormulaEvaluatePhase3.paramSpec("assetTurnover", "AT", "1.25"),
                                                  FormulaEvaluatePhase3.paramSpec("financialLeverage", "FL", "1.8"))
            case 359:
                return FormulaEvaluatePhase3.specPeriods(n, "periods", "5",
                                                         FormulaEvaluatePhase3.paramSpec("presentValue", "PV", "1000"),
                                                         FormulaEvaluatePhase3.paramSpec("futureGoal", "FV", "1500"))
            case 360:
                return FormulaEvaluatePhase3.specPeriods(n, "periods", "30",
                                                         FormulaEvaluatePhase3.paramSpec("futureGoal", "FV", "1000000"),
                                                         FormulaEvaluatePhase3.paramSpec("rate", "r", "0.08"))
            case 361:
                return FormulaEvaluatePhase3.specPeriods(n, "periods", "30",
                                                         FormulaEvaluatePhase3.paramSpec("portfolioValue", "PV",
                                                                                         "1000000"),
                                                         FormulaEvaluatePhase3.paramSpec("rate", "r", "0.08"))
            case 362:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("taxFreeYield", "Muni", "0.04"),
                                                  FormulaEvaluatePhase3.paramSpec("marginalTaxRate", "T", "0.30"))
            case 363:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("preTaxReturn", "Pre-tax", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("marginalTaxRate", "T", "0.25"))
            case 364:
                return FormulaEvaluatePhase3.specPeriods(n, "periods", "1",
                                                         FormulaEvaluatePhase3.paramSpec("putPrice", "P", "3"),
                                                         FormulaEvaluatePhase3.paramSpec("spot", "S", "50"),
                                                         FormulaEvaluatePhase3.paramSpec("strike", "K", "45"),
                                                         FormulaEvaluatePhase3.paramSpec("riskFreeRate", "r", "0.05"))
            case 365:
                return FormulaEvaluatePhase3.specPeriods(n, "periods", "1",
                                                         FormulaEvaluatePhase3.paramSpec("callPrice", "C", "6"),
                                                         FormulaEvaluatePhase3.paramSpec("spot", "S", "50"),
                                                         FormulaEvaluatePhase3.paramSpec("strike", "K", "45"),
                                                         FormulaEvaluatePhase3.paramSpec("riskFreeRate", "r", "0.05"))
            case 366:
                return FormulaEvaluatePhase3.specPeriods(n, "periods", "1",
                                                         FormulaEvaluatePhase3.paramSpec("spot", "S", "50"),
                                                         FormulaEvaluatePhase3.paramSpec("riskFreeRate", "r", "0.05"))
            case 367:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("spot", "S", "50"),
                                                  FormulaEvaluatePhase3.paramSpec("riskFreeRate", "r", "0.05"),
                                                  FormulaEvaluatePhase3.paramSpec("time", "T", "1"))
            case 368 | 369 | 370 | 371 | 372 | 373 | 374 | 375:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("spot", "S", "42"),
                                                  FormulaEvaluatePhase3.paramSpec("strike", "K", "40"),
                                                  FormulaEvaluatePhase3.paramSpec("riskFreeRate", "r", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("timeToMaturity", "T", "0.5"),
                                                  FormulaEvaluatePhase3.paramSpec("volatility", "param", "0.20"),
                                                  FormulaEvaluatePhase3.paramSpec("dividendYield", "q", "0"))
            case 376:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("nominalGdp", "Nominal", "1100"),
                                                  FormulaEvaluatePhase3.paramSpec("realGdp", "Real", "1000"))
            case 377:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("currentCpi", "CPI1", "105"),
                                                  FormulaEvaluatePhase3.paramSpec("priorCpi", "CPI0", "100"))
            case 378:
                return FormulaEvaluatePhase3.spec(n, FormulaEvaluatePhase3.paramSpec("reserveRequirementRatio", "RRR",
                                                                                     "0.10"))
            case 379:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("percentChangeQuantity", "%ﾎ撚",
                                                                                  "-0.05"),
                                                  FormulaEvaluatePhase3.paramSpec("percentChangePrice", "%ﾎ捻", "0.10"))
            case 380:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("percentChangeQuantity", "%ﾎ撚",
                                                                                  "0.08"),
                                                  FormulaEvaluatePhase3.paramSpec("percentChangeIncome", "%ﾎ悩",
                                                                                  "0.05"))
            case 381:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("neutralRate", "r*", "0.02"),
                                                  FormulaEvaluatePhase3.paramSpec("currentInflation", "ﾏ", "0.03"),
                                                  FormulaEvaluatePhase3.paramSpec("targetInflation", "ﾏ*", "0.02"),
                                                  FormulaEvaluatePhase3.paramSpec("outputGap", "Gap", "0.01"))
            case 382:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("unemployed", "Unemployed", "5"),
                                                  FormulaEvaluatePhase3.paramSpec("laborForce", "LF", "100"))
            case 383:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("changeConsumption", "ﾎ任", "80"),
                                                  FormulaEvaluatePhase3.paramSpec("changeIncome", "ﾎ悩", "100"))
            case 384:
                return FormulaEvaluatePhase3.spec(n, FormulaEvaluatePhase3.paramSpec("mpc", "MPC", "0.80"))
            case 387:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("fcffNextPeriod", "FCFF1", "120"),
                                                  FormulaEvaluatePhase3.paramSpec("wacc", "WACC", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("perpetualGrowth", "g", "0.03"))
            case 388:
                return FormulaEvalSpec.withFlowDefaults(
                    n,
                    [FormulaEvaluatePhase3.paramSpec("riskFree", "Rf", "0.03")],
                    True, True, False, False,
                    FormulaEvalFlowDefaults.FACTOR_BETAS_TWO,
                    FormulaEvalFlowDefaults.FACTOR_PREMIUMS_TWO,
                    "",
                )
            case 389:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("residualIncomeNextPeriod", "RI1",
                                                                                  "10"),
                                                  FormulaEvaluatePhase3.paramSpec("requiredReturn", "r", "0.10"),
                                                  FormulaEvaluatePhase3.paramSpec("longTermGrowth", "g", "0.04"))
            case 390:
                periodParams = [
                    FormulaEvaluatePhase3.paramSpec("beginningBookValue", "BV0", "500"),
                    FormulaEvaluatePhase3.paramSpec("requiredReturn", "r", "0.10"),
                    FormulaEvaluatePhase3.paramSpec("terminalValue", "TV", "200"),
                    FormulaEvaluatePhase3.paramSpec("terminalPeriod", "Terminal period", "5"),
                ]
                return FormulaEvalSpec.of(n, periodParams, True, False, False, True)
            case 391:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("revenue", "Revenue", "500"),
                                                  FormulaEvaluatePhase3.paramSpec("operatingExpenses", "OpEx", "200"))
            case 392:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("noi", "NOI", "300"),
                                                  FormulaEvaluatePhase3.paramSpec("propertyValue", "Value", "4000"))
            case 393:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("noi", "NOI", "300"),
                                                  FormulaEvaluatePhase3.paramSpec("capRate", "Cap rate", "0.075"))
            case 394:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("contributionMarginTotal", "CM",
                                                                                  "400"),
                                                  FormulaEvaluatePhase3.paramSpec("ebit", "EBIT", "150"))
            case 395:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase3.paramSpec("interest", "Interest", "20"))
            case 396:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("fixedCost", "FC", "100000"),
                                                  FormulaEvaluatePhase3.paramSpec("variableCostRatio", "VC/S", "0.60"))
            case 397:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("totalDebt", "Debt", "300"),
                                                  FormulaEvaluatePhase3.paramSpec("ebitda", "EBITDA", "190"))
            case 398:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("netDebt", "Net debt", "200"),
                                                  FormulaEvaluatePhase3.paramSpec("ebitda", "EBITDA", "190"))
            case 399:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("ebitda", "EBITDA", "190"),
                                                  FormulaEvaluatePhase3.paramSpec("capex", "CapEx", "50"),
                                                  FormulaEvaluatePhase3.paramSpec("interestPlusPrincipal", "DS", "80"))
            case 400:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase3.paramSpec("fixedCharges", "Fixed", "10"),
                                                  FormulaEvaluatePhase3.paramSpec("interest", "Interest", "20"))
            case 401:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("totalAssets", "Assets", "1000"),
                                                  FormulaEvaluatePhase3.paramSpec("equity", "Equity", "400"))
            case 402:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase3.paramSpec("interest", "Interest", "20"))
            case 403:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("contributionMarginTotal", "CM",
                                                                                  "400"),
                                                  FormulaEvaluatePhase3.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase3.paramSpec("interest", "Interest", "20"))
            case 404:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase3.paramSpec("interest", "Interest", "20"),
                                                  FormulaEvaluatePhase3.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase3.paramSpec("shares", "Shares", "50"))
            case 405:
                return FormulaEvaluatePhase3.spec(n,
                                                  FormulaEvaluatePhase3.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase3.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase3.paramSpec("shares", "Shares", "50"))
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
    def boolResult(b: bool):
        return FinanceMath.bd(1) if b else FinanceMath.bd(0)

    @staticmethod
    def specFlowsWithDefault(n: int, defaultFlows: str, *params):
        return FormulaEvalSpec.withFlowDefaults(n, list(params), True, False, False, False, defaultFlows, "", "")

    @staticmethod
    def specThreeFlows(n: int, *params):
        return FormulaEvalSpec.of(n, list(params), True, True, True, False)
