"""FormulaCalculationAppService — exposes standard formula calculations via REST."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import List, Sequence

from func.app.formula.capital_structure_scenario_dto import CapitalStructureScenarioDto
from func.app.formula.finance_scenario_dto import FinanceScenarioDto
from func.app.formula.formula_evaluate_dto import FormulaEvaluateDto
from func.app.formula.formula_path_dto import FormulaPathDto
from func.dom.formula.banking.banking_metrics_formulas import BankingMetricsFormulas
from func.dom.formula.bond.bond_valuation_formulas import BondValuationFormulas
from func.dom.formula.budgeting.capital_budgeting_formulas import CapitalBudgetingFormulas
from func.dom.formula.capital.cost_of_capital_formulas import CostOfCapitalFormulas
from func.dom.formula.capitalstructure.capital_structure_scenario_engine import (
    CapitalStructureScenarioEngine,
)
from func.dom.formula.cashflow.cash_flow_management_formulas import (
    CashFlowManagementFormulas,
)
from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.formula_catalog import FormulaCatalog
from func.dom.formula.lease.ifrs16_lease_formulas import Ifrs16LeaseFormulas
from func.dom.formula.models.apv_full_formulas import ApvFullFormulas
from func.dom.formula.options.options_formulas import OptionsFormulas
from func.dom.formula.options.trinomial_options_formulas import TrinomialOptionsFormulas
from func.dom.formula.portfolio.efficient_frontier_formulas import EfficientFrontierFormulas
from func.dom.formula.portfolio.portfolio_management_formulas import (
    PortfolioManagementFormulas,
)
from func.dom.formula.risk.factor_model_formulas import FactorModelFormulas
from func.dom.formula.risk.risk_return_formulas import RiskReturnFormulas
from func.dom.formula.risk.value_at_risk_formulas import ValueAtRiskFormulas
from func.dom.formula.scenario.apv_capital_structure_scenario_engine import (
    ApvCapitalStructureScenarioEngine,
)
from func.dom.formula.scenario.finance_scenario_engine import FinanceScenarioEngine
from func.dom.formula.scenario.portfolio_scenario_engine import PortfolioScenarioEngine
from func.dom.formula.stock.stock_valuation_formulas import StockValuationFormulas
from func.dom.formula.tvm.time_value_of_money_formulas import TimeValueOfMoneyFormulas
from func.dom.service.corporate_finance_formula_service import (
    CorporateFinanceFormulaService,
)


class FormulaCalculationAppService:
    """Application service — FormulaWebService façade (Java FormulaCalculationAppService)."""

    def __init__(self) -> None:
        self.domain = CorporateFinanceFormulaService()

    def catalogInfo(self) -> "FormulaCalculationAppService.CatalogInfo":
        return FormulaCalculationAppService.CatalogInfo(
            FormulaCatalog.MIN,
            FormulaCatalog.MAX,
            FormulaCalculationAppService._FormulaConventionSummary.text(),
        )

    def resolveModule(self, formulaNumber: int):
        return FormulaCatalog.moduleOf(formulaNumber)

    def gordonGrowthPrice(
        self, dividend1: Decimal, requiredReturn: Decimal, growth: Decimal
    ) -> Decimal:
        return StockValuationFormulas.gordonGrowthPrice(dividend1, requiredReturn, growth)

    def wacc(
        self,
        weightDebt: Decimal,
        costDebt: Decimal,
        taxRate: Decimal,
        weightPreferred: Decimal,
        costPreferred: Decimal,
        weightEquity: Decimal,
        costEquity: Decimal,
    ) -> Decimal:
        return CostOfCapitalFormulas.weightedAverageCostOfCapital(
            weightDebt, costDebt, taxRate, weightPreferred, costPreferred, weightEquity, costEquity
        )

    def blackScholesCall(
        self,
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        timeToMaturity: Decimal,
        volatility: Decimal,
        dividendYield: Decimal,
    ) -> Decimal:
        return OptionsFormulas.blackScholesCall(
            spot, strike, riskFreeRate, timeToMaturity, volatility, dividendYield
        )

    def dollarValueAtRisk(
        self,
        portfolioValue: Decimal,
        meanReturn: Decimal,
        stdDev: Decimal,
        zScore: Decimal,
    ) -> Decimal:
        return ValueAtRiskFormulas.dollarValueAtRisk(
            portfolioValue, meanReturn, stdDev, zScore
        )

    def millerOrrSpread(
        self, transactionCost: Decimal, cashFlowVariance: Decimal, opportunityCost: Decimal
    ) -> Decimal:
        return CashFlowManagementFormulas.millerOrrSpread(
            transactionCost, cashFlowVariance, opportunityCost
        )

    def bondPriceSemiannualUs(
        self,
        annualCouponRate: Decimal,
        faceValue: Decimal,
        annualYtm: Decimal,
        yearsToMaturity: int,
    ) -> Decimal:
        return BondValuationFormulas.bondPriceSemiannualUs(
            annualCouponRate, faceValue, annualYtm, yearsToMaturity
        )

    def liquidityCoverageRatioBasel(
        self, hqla: Decimal, totalCashOutflows: Decimal, totalCashInflows: Decimal
    ) -> Decimal:
        return BankingMetricsFormulas.liquidityCoverageRatioBasel(
            hqla, totalCashOutflows, totalCashInflows
        )

    def npv(self, rate: Decimal, cashFlows: Sequence[Decimal]) -> Decimal:
        return CapitalBudgetingFormulas.netPresentValue(rate, cashFlows)

    def irr(self, cashFlows: Sequence[Decimal]) -> Decimal:
        return CapitalBudgetingFormulas.internalRateOfReturn(cashFlows)

    def capm(self, riskFree: Decimal, beta: Decimal, marketReturn: Decimal) -> Decimal:
        return RiskReturnFormulas.capmExpectedReturn(riskFree, beta, marketReturn)

    def sharpe(
        self, portfolioReturn: Decimal, riskFree: Decimal, portfolioStdDev: Decimal
    ) -> Decimal:
        return RiskReturnFormulas.sharpeRatio(portfolioReturn, riskFree, portfolioStdDev)

    def tangencyWeightAsset1(
        self,
        expectedReturn1: Decimal,
        expectedReturn2: Decimal,
        riskFree: Decimal,
        variance1: Decimal,
        variance2: Decimal,
        covariance12: Decimal,
    ) -> Decimal:
        return PortfolioManagementFormulas.tangencyWeightAsset1(
            expectedReturn1, expectedReturn2, riskFree, variance1, variance2, covariance12
        )

    def futureValue(self, presentValue: Decimal, rate: Decimal, periods: int) -> Decimal:
        return TimeValueOfMoneyFormulas.futureValue(presentValue, rate, periods)

    def sustainableGrowth(self, roe: Decimal, retentionRatio: Decimal) -> Decimal:
        return StockValuationFormulas.sustainableGrowth(roe, retentionRatio)

    def leaseLiabilityPv(self, ibr: Decimal, leasePayments: Sequence[Decimal]) -> Decimal:
        return Ifrs16LeaseFormulas.leaseLiabilityPresentValue(ibr, leasePayments)

    def globalMinimumVarianceWeights(self, covarianceMatrix: Sequence[Sequence[Decimal]]):
        return EfficientFrontierFormulas.globalMinimumVarianceWeights(covarianceMatrix)

    def trinomialAmericanPut(
        self,
        spot: Decimal,
        strike: Decimal,
        riskFreeRate: Decimal,
        volatility: Decimal,
        timeToMaturity: Decimal,
        steps: int,
    ) -> Decimal:
        return TrinomialOptionsFormulas.trinomialAmericanPut(
            spot, strike, riskFreeRate, FinanceMath.bd(0), volatility, timeToMaturity, steps
        )

    def famaFrenchSixFactorReturn(
        self,
        riskFree: Decimal,
        marketRiskPremium: Decimal,
        smbPremium: Decimal,
        hmlPremium: Decimal,
        rmwPremium: Decimal,
        cmaPremium: Decimal,
        momentumPremium: Decimal,
        betaMarket: Decimal,
        betaSize: Decimal,
        betaValue: Decimal,
        betaProfitability: Decimal,
        betaInvestment: Decimal,
        betaMomentum: Decimal,
    ) -> Decimal:
        return FactorModelFormulas.famaFrenchSixFactorWithMomentum(
            riskFree,
            marketRiskPremium,
            smbPremium,
            hmlPremium,
            rmwPremium,
            cmaPremium,
            momentumPremium,
            betaMarket,
            betaSize,
            betaValue,
            betaProfitability,
            betaInvestment,
            betaMomentum,
        )

    def apvFull(
        self,
        unleveredCost: Decimal,
        ufcf: Sequence[Decimal],
        interestSchedule: Sequence[Decimal],
        taxRate: Decimal,
        distressProbabilities: Sequence[Decimal],
        distressCosts: Sequence[Decimal],
        discountRate: Decimal,
    ) -> Decimal:
        return ApvFullFormulas.adjustedPresentValueFull(
            unleveredCost,
            ufcf,
            interestSchedule,
            taxRate,
            distressProbabilities,
            distressCosts,
            discountRate,
        )

    def evaluateCapitalStructureAtDebt(
        self,
        input_: CapitalStructureScenarioDto.ScenarioInput,
        targetDebt: Decimal,
        baselineDebt: Decimal,
    ) -> CapitalStructureScenarioDto.ScenarioResult:
        return CapitalStructureScenarioDto.fromDomain(
            CapitalStructureScenarioEngine.evaluateAtDebt(
                CapitalStructureScenarioDto.toDomain(input_), targetDebt, baselineDebt, 0, "single"
            )
        )

    def debtCapitalScenarios(
        self,
        input_: CapitalStructureScenarioDto.ScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
    ):
        domain = CapitalStructureScenarioEngine.debtCapitalScenarios(
            CapitalStructureScenarioDto.toDomain(input_), baselineDebt, targetDebtLevels
        )
        return tuple(CapitalStructureScenarioDto.fromDomain(r) for r in domain)

    def ebitStressScenarios(
        self,
        input_: CapitalStructureScenarioDto.ScenarioInput,
        fixedDebt: Decimal,
        baselineDebt: Decimal,
        ebitLevels: Sequence[Decimal],
    ):
        domain = CapitalStructureScenarioEngine.ebitStressScenarios(
            CapitalStructureScenarioDto.toDomain(input_), fixedDebt, baselineDebt, ebitLevels
        )
        return tuple(CapitalStructureScenarioDto.fromDomain(r) for r in domain)

    def findMinimumWaccScenario(
        self,
        input_: CapitalStructureScenarioDto.ScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
    ) -> CapitalStructureScenarioDto.ScenarioResult:
        return CapitalStructureScenarioDto.fromDomain(
            CapitalStructureScenarioEngine.findMinimumWaccScenario(
                CapitalStructureScenarioDto.toDomain(input_), baselineDebt, targetDebtLevels
            )
        )

    def compareFinancingPlans(
        self,
        ebit: Decimal,
        taxRate: Decimal,
        planA: CapitalStructureScenarioDto.FinancingPlanRequest,
        planB: CapitalStructureScenarioDto.FinancingPlanRequest,
    ) -> CapitalStructureScenarioDto.FinancingComparisonResult:
        return CapitalStructureScenarioDto.fromDomain(
            CapitalStructureScenarioEngine.compareFinancingPlans(
                ebit,
                taxRate,
                CapitalStructureScenarioDto.toDomainPlan(planA),
                CapitalStructureScenarioDto.toDomainPlan(planB),
            )
        )

    def apvDebtCapitalScenarios(
        self,
        input_: CapitalStructureScenarioDto.ScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
        apvOverlay: FinanceScenarioDto.ApvOverlayRequest,
    ):
        domain = ApvCapitalStructureScenarioEngine.apvDebtCapitalScenarios(
            CapitalStructureScenarioDto.toDomain(input_),
            baselineDebt,
            targetDebtLevels,
            FinanceScenarioDto.toApvOverlay(apvOverlay),
        )
        return self._mapCapitalResults(domain)

    def findMaximumApvScenario(
        self,
        input_: CapitalStructureScenarioDto.ScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
        apvOverlay: FinanceScenarioDto.ApvOverlayRequest,
    ) -> CapitalStructureScenarioDto.ScenarioResult:
        return CapitalStructureScenarioDto.fromDomain(
            ApvCapitalStructureScenarioEngine.findMaximumApvScenario(
                CapitalStructureScenarioDto.toDomain(input_),
                baselineDebt,
                targetDebtLevels,
                FinanceScenarioDto.toApvOverlay(apvOverlay),
            )
        )

    def rebalanceToTangency(
        self, portfolioInput: FinanceScenarioDto.PortfolioInputRequest
    ) -> FinanceScenarioDto.PortfolioResult:
        return FinanceScenarioDto.fromPortfolioDomain(
            PortfolioScenarioEngine.rebalanceToTangency(
                FinanceScenarioDto.toPortfolioInput(portfolioInput)
            )
        )

    def returnStressScenarios(
        self,
        portfolioInput: FinanceScenarioDto.PortfolioInputRequest,
        returnShocks: Sequence[Decimal],
    ):
        domain = PortfolioScenarioEngine.returnStressScenarios(
            FinanceScenarioDto.toPortfolioInput(portfolioInput), returnShocks
        )
        return tuple(FinanceScenarioDto.fromPortfolioDomain(r) for r in domain)

    def integratedAnalysis(
        self, request: FinanceScenarioDto.IntegratedAnalysisRequest
    ) -> FinanceScenarioDto.IntegratedResult:
        return FinanceScenarioDto.fromIntegratedDomain(
            FinanceScenarioEngine.integratedAnalysis(
                CapitalStructureScenarioDto.toDomain(
                    CapitalStructureScenarioDto.toInput(request.capitalInput)
                ),
                request.baselineDebt,
                request.targetDebtLevels,
                FinanceScenarioDto.toApvOverlay(request.apvOverlay),
                FinanceScenarioDto.toPortfolioInput(request.portfolioInput),
            )
        )

    @staticmethod
    def _mapCapitalResults(domain) -> tuple:
        return tuple(CapitalStructureScenarioDto.fromDomain(r) for r in domain)

    def evaluateFormula(
        self, request: FormulaEvaluateDto.EvaluateRequest
    ) -> FormulaEvaluateDto.EvaluateResponse:
        return FormulaEvaluateDto.evaluate(request)

    def evaluateSpecs(self, phaseId: int) -> List[FormulaEvaluateDto.SpecDto]:
        return FormulaEvaluateDto.specsForPhase(phaseId)

    def evaluatePhases(self) -> List[FormulaEvaluateDto.PhaseInfoDto]:
        return FormulaEvaluateDto.allPhases()

    def pathList(self) -> List[FormulaPathDto.PathSummaryDto]:
        return FormulaPathDto.listPaths()

    def pathTaxonomy(self) -> List[FormulaPathDto.KindMetaDto]:
        return FormulaPathDto.taxonomy()

    def pathScenarios(self) -> List[FormulaPathDto.ScenarioDto]:
        return FormulaPathDto.scenarios()

    def pathTree(self, request: FormulaPathDto.TreeRequest) -> FormulaPathDto.TreeResponse:
        return FormulaPathDto.buildTree(request)

    @dataclass(frozen=True, slots=True)
    class CatalogInfo:
        minFormula: int
        maxFormula: int
        conventions: str

    class _FormulaConventionSummary:
        @staticmethod
        def text() -> str:
            return (
                "RWJ/BMA/BKM curriculum. Conventions: OCF #4, VaR dollar loss, "
                "Sortino full-sample, Basel LCR 75%, BSM with q, Gordon r>g."
            )
