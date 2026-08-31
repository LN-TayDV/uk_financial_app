"""FinanceScenarioEngine — leverage + APV + portfolio risk & rebalance (#506–510)."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Sequence

from func.dom.formula.capitalstructure.capital_structure_scenario_engine import (
    CapitalStructureScenarioEngine,
)
from func.dom.formula.capitalstructure.capital_structure_scenario_input import (
    CapitalStructureScenarioInput,
)
from func.dom.formula.capitalstructure.capital_structure_scenario_result import (
    CapitalStructureScenarioResult,
)
from func.dom.formula.scenario.apv_capital_structure_scenario_engine import (
    ApvCapitalStructureScenarioEngine,
)
from func.dom.formula.scenario.apv_scenario_overlay import ApvScenarioOverlay
from func.dom.formula.scenario.portfolio_scenario_engine import PortfolioScenarioEngine
from func.dom.formula.scenario.portfolio_scenario_input import PortfolioScenarioInput
from func.dom.formula.scenario.portfolio_scenario_result import PortfolioScenarioResult


class FinanceScenarioEngine:
    def __init__(self) -> None:
        raise TypeError("FinanceScenarioEngine is a static utility class")

    @dataclass(frozen=True, slots=True)
    class IntegratedAnalysisResult:
        apvDebtSweep: list[CapitalStructureScenarioResult]
        maximumApvScenario: CapitalStructureScenarioResult
        minimumWaccScenario: CapitalStructureScenarioResult
        currentPortfolio: PortfolioScenarioResult
        tangencyPortfolio: PortfolioScenarioResult
        apvWaccComparison: ApvCapitalStructureScenarioEngine.ApvWaccComparison

    @dataclass(frozen=True, slots=True)
    class FullFinancePlan:
        optimalApvCapitalStructure: CapitalStructureScenarioResult
        tangencyRebalance: PortfolioScenarioResult
        rebalanceTurnoverRatio: Decimal

    @dataclass(frozen=True, slots=True)
    class LeveragePortfolioRiskSnapshot:
        capitalStructure: CapitalStructureScenarioResult
        portfolio: PortfolioScenarioResult

    @dataclass(frozen=True, slots=True)
    class CombinedStressResult:
        ebitStressScenarios: list[CapitalStructureScenarioResult]
        returnStressScenarios: list[PortfolioScenarioResult]

    @dataclass(frozen=True, slots=True)
    class PortfolioRebalanceComparison:
        tangencyRebalance: PortfolioScenarioResult
        gmvpRebalance: PortfolioScenarioResult
        higherSharpeStrategy: str

    # #506 Integrated analysis: debt sweep (APV) + portfolio tangency rebalance
    @staticmethod
    def integratedAnalysis(
        capitalInput: CapitalStructureScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
        apvOverlay: ApvScenarioOverlay,
        portfolioInput: PortfolioScenarioInput,
    ) -> "FinanceScenarioEngine.IntegratedAnalysisResult":
        apvSweep = ApvCapitalStructureScenarioEngine.apvDebtCapitalScenarios(
            capitalInput, baselineDebt, targetDebtLevels, apvOverlay
        )
        maxApv = ApvCapitalStructureScenarioEngine.findMaximumApvScenario(
            capitalInput, baselineDebt, targetDebtLevels, apvOverlay
        )
        minWacc = CapitalStructureScenarioEngine.findMinimumWaccScenario(
            capitalInput, baselineDebt, targetDebtLevels
        )
        tangency = PortfolioScenarioEngine.rebalanceToTangency(portfolioInput)
        current = PortfolioScenarioEngine.evaluateAtWeights(
            portfolioInput, portfolioInput.currentWeights, 0, "current"
        )
        return FinanceScenarioEngine.IntegratedAnalysisResult(
            apvSweep,
            maxApv,
            minWacc,
            current,
            tangency,
            ApvCapitalStructureScenarioEngine.compareApvAndWaccOptima(
                capitalInput, baselineDebt, targetDebtLevels, apvOverlay
            ),
        )

    # #507 Full capital & portfolio plan: optimal APV debt + tangency rebalance trades
    @staticmethod
    def fullCapitalAndPortfolioPlan(
        capitalInput: CapitalStructureScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
        apvOverlay: ApvScenarioOverlay,
        portfolioInput: PortfolioScenarioInput,
    ) -> "FinanceScenarioEngine.FullFinancePlan":
        optimalDebt = ApvCapitalStructureScenarioEngine.findMaximumApvScenario(
            capitalInput, baselineDebt, targetDebtLevels, apvOverlay
        )
        tangency = PortfolioScenarioEngine.rebalanceToTangency(portfolioInput)
        turnover = PortfolioScenarioEngine.rebalanceTurnoverRatio(
            tangency.rebalanceTrades, portfolioInput.portfolioValue
        )
        return FinanceScenarioEngine.FullFinancePlan(optimalDebt, tangency, turnover)

    # #508 Leverage + portfolio risk snapshot at current state
    @staticmethod
    def leveragePortfolioRiskSnapshot(
        capitalInput: CapitalStructureScenarioInput,
        currentDebt: Decimal,
        portfolioInput: PortfolioScenarioInput,
    ) -> "FinanceScenarioEngine.LeveragePortfolioRiskSnapshot":
        capital = CapitalStructureScenarioEngine.evaluateAtDebt(
            capitalInput, currentDebt, currentDebt, 0, "current-leverage"
        )
        portfolio = PortfolioScenarioEngine.evaluateAtWeights(
            portfolioInput, portfolioInput.currentWeights, 0, "current-portfolio"
        )
        return FinanceScenarioEngine.LeveragePortfolioRiskSnapshot(capital, portfolio)

    # #509 Stress both EBIT (leverage) and portfolio returns simultaneously
    @staticmethod
    def combinedStressAnalysis(
        capitalInput: CapitalStructureScenarioInput,
        fixedDebt: Decimal,
        baselineDebt: Decimal,
        ebitLevels: Sequence[Decimal],
        portfolioInput: PortfolioScenarioInput,
        returnShocks: Sequence[Decimal],
    ) -> "FinanceScenarioEngine.CombinedStressResult":
        ebitStress = CapitalStructureScenarioEngine.ebitStressScenarios(
            capitalInput, fixedDebt, baselineDebt, ebitLevels
        )
        returnStress = PortfolioScenarioEngine.returnStressScenarios(
            portfolioInput, returnShocks
        )
        return FinanceScenarioEngine.CombinedStressResult(ebitStress, returnStress)

    # #510 Compare GMVP vs tangency rebalance
    @staticmethod
    def compareRebalanceStrategies(
        input: PortfolioScenarioInput,
    ) -> "FinanceScenarioEngine.PortfolioRebalanceComparison":
        tangency = PortfolioScenarioEngine.rebalanceToTangency(input)
        gmvp = PortfolioScenarioEngine.rebalanceToGlobalMinimumVariance(input)
        preferredSharpe = (
            "tangency" if tangency.sharpeRatio >= gmvp.sharpeRatio else "gmvp"
        )
        return FinanceScenarioEngine.PortfolioRebalanceComparison(
            tangency, gmvp, preferredSharpe
        )
