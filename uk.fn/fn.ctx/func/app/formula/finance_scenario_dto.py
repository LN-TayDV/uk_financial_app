"""FinanceScenarioDto — app-layer DTOs for unified finance scenario engine (#491–510)."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Optional, Sequence

from func.app.formula.capital_structure_scenario_dto import CapitalStructureScenarioDto
from func.dom.formula.scenario.apv_scenario_overlay import ApvScenarioOverlay
from func.dom.formula.scenario.finance_scenario_engine import FinanceScenarioEngine
from func.dom.formula.scenario.portfolio_scenario_input import PortfolioScenarioInput
from func.dom.formula.scenario.portfolio_scenario_result import PortfolioScenarioResult
from func.dom.formula.scenario.rebalance_trade import RebalanceTrade


class FinanceScenarioDto:
    def __init__(self) -> None:
        raise TypeError("FinanceScenarioDto is a static utility class")

    @staticmethod
    def toApvOverlay(request: "FinanceScenarioDto.ApvOverlayRequest") -> ApvScenarioOverlay:
        return ApvScenarioOverlay(
            request.unleveredFreeCashFlows,
            request.unleveredCostOfCapital,
            request.shieldAndDistressDiscountRate,
            request.directDistressCostFraction,
            request.indirectDistressCostPv,
        )

    @staticmethod
    def toPortfolioInput(request: "FinanceScenarioDto.PortfolioInputRequest") -> PortfolioScenarioInput:
        return PortfolioScenarioInput(
            request.currentWeights,
            request.expectedReturns,
            request.covarianceMatrix,
            request.assetStdDevs,
            request.assetBetas,
            request.riskFreeRate,
            request.portfolioValue,
            request.zScoreForVar,
        )

    @staticmethod
    def fromPortfolioDomain(result: PortfolioScenarioResult) -> "FinanceScenarioDto.PortfolioResult":
        trades = tuple(
            FinanceScenarioDto.RebalanceTradeDto(
                t.assetIndex, t.currentWeight, t.targetWeight, t.weightChange, t.tradeAmount
            )
            for t in result.rebalanceTrades
        )
        return FinanceScenarioDto.PortfolioResult(
            result.scenarioIndex,
            result.label,
            tuple(result.weights),
            result.expectedReturn,
            result.stdDev,
            result.sharpeRatio,
            result.portfolioBeta,
            result.dollarVar,
            result.herfindahlIndex,
            result.effectiveBets,
            result.diversificationRatio,
            trades,
        )

    @staticmethod
    def fromIntegratedDomain(
        result: FinanceScenarioEngine.IntegratedAnalysisResult,
    ) -> "FinanceScenarioDto.IntegratedResult":
        sweep = tuple(CapitalStructureScenarioDto.fromDomain(r) for r in result.apvDebtSweep)
        return FinanceScenarioDto.IntegratedResult(
            sweep,
            CapitalStructureScenarioDto.fromDomain(result.maximumApvScenario),
            CapitalStructureScenarioDto.fromDomain(result.minimumWaccScenario),
            FinanceScenarioDto.fromPortfolioDomain(result.currentPortfolio),
            FinanceScenarioDto.fromPortfolioDomain(result.tangencyPortfolio),
        )

    @dataclass(frozen=True, slots=True)
    class ApvOverlayRequest:
        unleveredFreeCashFlows: Sequence[Decimal]
        unleveredCostOfCapital: Decimal
        shieldAndDistressDiscountRate: Decimal
        directDistressCostFraction: Decimal
        indirectDistressCostPv: Decimal

    @dataclass(frozen=True, slots=True)
    class PortfolioInputRequest:
        currentWeights: Sequence[Decimal]
        expectedReturns: Sequence[Decimal]
        covarianceMatrix: Sequence[Sequence[Decimal]]
        assetStdDevs: Sequence[Decimal]
        assetBetas: Sequence[Decimal]
        riskFreeRate: Decimal
        portfolioValue: Decimal
        zScoreForVar: Decimal

    @dataclass(frozen=True, slots=True)
    class RebalanceTradeDto:
        assetIndex: int
        currentWeight: Decimal
        targetWeight: Decimal
        weightChange: Decimal
        tradeAmount: Decimal

    @dataclass(frozen=True, slots=True)
    class PortfolioResult:
        scenarioIndex: int
        label: str
        weights: tuple
        expectedReturn: Decimal
        stdDev: Decimal
        sharpeRatio: Decimal
        portfolioBeta: Decimal
        dollarVar: Decimal
        herfindahlIndex: Decimal
        effectiveBets: Decimal
        diversificationRatio: Decimal
        rebalanceTrades: tuple

    @dataclass(frozen=True, slots=True)
    class IntegratedResult:
        apvDebtSweep: tuple
        maximumApvScenario: CapitalStructureScenarioDto.ScenarioResult
        minimumWaccScenario: CapitalStructureScenarioDto.ScenarioResult
        currentPortfolio: "FinanceScenarioDto.PortfolioResult"
        tangencyPortfolio: "FinanceScenarioDto.PortfolioResult"

    @dataclass(frozen=True, slots=True)
    class IntegratedAnalysisRequest:
        capitalInput: CapitalStructureScenarioDto.ScenarioInputRequest
        baselineDebt: Decimal
        targetDebtLevels: Sequence[Decimal]
        apvOverlay: "FinanceScenarioDto.ApvOverlayRequest"
        portfolioInput: "FinanceScenarioDto.PortfolioInputRequest"
