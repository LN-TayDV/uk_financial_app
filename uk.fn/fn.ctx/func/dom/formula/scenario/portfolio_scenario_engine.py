"""PortfolioScenarioEngine — #496–505 via ``native.portfolio_scenario``."""
from __future__ import annotations

from decimal import Decimal
from typing import Optional, Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import bridge as B
from func.dom.formula.native import frontier as Fron
from func.dom.formula.native import portfolio_scenario as K
from func.dom.formula.native.portfolio_scenario import PortfolioScenarioFloat
from func.dom.formula.scenario.portfolio_scenario_input import PortfolioScenarioInput
from func.dom.formula.scenario.portfolio_scenario_result import PortfolioScenarioResult
from func.dom.formula.scenario.rebalance_trade import RebalanceTrade


def _fMat(matrix: Sequence[Sequence[Decimal]]) -> list[list[float]]:
    return [[float(c) for c in row] for row in matrix]


def _optSeq(values: Optional[Sequence[Decimal]]) -> Optional[list[float]]:
    if values is None:
        return None
    return B.fSeq(values)


class PortfolioScenarioEngine:
    def __init__(self) -> None:
        raise TypeError("PortfolioScenarioEngine is a static utility class")

    @staticmethod
    def evaluateAtWeights(
        input: PortfolioScenarioInput,
        weights: Sequence[Decimal],
        scenarioIndex: int,
        label: str,
    ) -> PortfolioScenarioResult:
        try:
            raw = K.evaluateAtWeights(
                B.fSeq(input.currentWeights),
                B.fSeq(input.expectedReturns),
                _fMat(input.covarianceMatrix),
                _optSeq(input.assetStdDevs),
                _optSeq(input.assetBetas),
                float(input.riskFreeRate),
                float(input.portfolioValue),
                float(input.zScoreForVar),
                B.fSeq(weights),
            )
        except ValueError as ex:
            msg = str(ex).lower()
            if "weights" in msg:
                raise FormulaErrors.weightsLengthMismatch() from ex
            raise FormulaErrors.arrayLengthMismatch() from ex
        return PortfolioScenarioEngine._toResult(raw, scenarioIndex, label)

    @staticmethod
    def rebalancePlan(
        currentWeights: Sequence[Decimal],
        targetWeights: Sequence[Decimal],
        portfolioValue: Decimal,
    ) -> list[RebalanceTrade]:
        try:
            raw = K.rebalancePlan(
                B.fSeq(currentWeights), B.fSeq(targetWeights), float(portfolioValue)
            )
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex
        return [
            RebalanceTrade(
                t.assetIndex,
                B.d(t.currentWeight),
                B.d(t.targetWeight),
                B.d(t.weightChange),
                B.d(t.tradeAmount),
            )
            for t in raw
        ]

    @staticmethod
    def rebalanceToTangency(input: PortfolioScenarioInput) -> PortfolioScenarioResult:
        tangency = [
            B.d(w)
            for w in Fron.tangencyPortfolioWeights(
                B.fSeq(input.expectedReturns),
                _fMat(input.covarianceMatrix),
                float(input.riskFreeRate),
            )
        ]
        return PortfolioScenarioEngine.evaluateAtWeights(
            input, tangency, 0, "tangency-rebalance"
        )

    @staticmethod
    def efficientFrontierPoint(
        input: PortfolioScenarioInput,
        targetReturn: Decimal,
    ) -> PortfolioScenarioResult:
        weights = [
            B.d(w)
            for w in Fron.efficientFrontierWeights(
                float(targetReturn),
                B.fSeq(input.expectedReturns),
                _fMat(input.covarianceMatrix),
            )
        ]
        return PortfolioScenarioEngine.evaluateAtWeights(
            input, weights, 0, f"frontier-{targetReturn}"
        )

    @staticmethod
    def rebalanceToGlobalMinimumVariance(input: PortfolioScenarioInput) -> PortfolioScenarioResult:
        gmvp = [
            B.d(w)
            for w in Fron.globalMinimumVarianceWeights(_fMat(input.covarianceMatrix))
        ]
        return PortfolioScenarioEngine.evaluateAtWeights(input, gmvp, 0, "gmvp-rebalance")

    @staticmethod
    def returnStressScenarios(
        input: PortfolioScenarioInput,
        returnShocks: Sequence[Decimal],
    ) -> list[PortfolioScenarioResult]:
        rawList = K.returnStressScenarios(
            B.fSeq(input.currentWeights),
            B.fSeq(input.expectedReturns),
            _fMat(input.covarianceMatrix),
            _optSeq(input.assetStdDevs),
            _optSeq(input.assetBetas),
            float(input.riskFreeRate),
            float(input.portfolioValue),
            float(input.zScoreForVar),
            B.fSeq(returnShocks),
        )
        return [
            PortfolioScenarioEngine._toResult(raw, i, f"return-shock-{i}")
            for i, raw in enumerate(rawList)
        ]

    @staticmethod
    def volatilityStressScenario(
        input: PortfolioScenarioInput,
        volatilityMultiplier: Decimal,
    ) -> PortfolioScenarioResult:
        raw = K.volatilityStressWeights(
            B.fSeq(input.currentWeights),
            B.fSeq(input.expectedReturns),
            _fMat(input.covarianceMatrix),
            _optSeq(input.assetStdDevs),
            _optSeq(input.assetBetas),
            float(input.riskFreeRate),
            float(input.portfolioValue),
            float(input.zScoreForVar),
            float(volatilityMultiplier),
        )
        return PortfolioScenarioEngine._toResult(
            raw, 0, f"vol-stress-{volatilityMultiplier}"
        )

    @staticmethod
    def efficientFrontierSweep(
        input: PortfolioScenarioInput,
        targetReturns: Sequence[Decimal],
    ) -> list[PortfolioScenarioResult]:
        return [
            PortfolioScenarioEngine.efficientFrontierPoint(input, targetReturns[i])
            for i in range(len(targetReturns))
        ]

    @staticmethod
    def totalRebalanceNotional(trades: Sequence[RebalanceTrade]) -> Decimal:
        import numpy as np

        amounts = np.asarray([float(t.tradeAmount) for t in trades], dtype=np.float64)
        return B.d(float(np.sum(amounts)))

    @staticmethod
    def rebalanceTurnoverRatio(
        trades: Sequence[RebalanceTrade],
        portfolioValue: Decimal,
    ) -> Decimal:
        from func.dom.formula.native import scenario as S

        return B.d(
            S.rebalanceTurnoverRatio(
                float(PortfolioScenarioEngine.totalRebalanceNotional(trades)),
                float(portfolioValue),
            )
        )

    @staticmethod
    def _toResult(
        raw: PortfolioScenarioFloat, scenarioIndex: int, label: str
    ) -> PortfolioScenarioResult:
        trades = tuple(
            RebalanceTrade(
                t.assetIndex,
                B.d(t.currentWeight),
                B.d(t.targetWeight),
                B.d(t.weightChange),
                B.d(t.tradeAmount),
            )
            for t in raw.rebalanceTrades
        )
        return PortfolioScenarioResult(
            scenarioIndex,
            label,
            tuple(B.d(w) for w in raw.weights),
            B.d(raw.expectedReturn),
            B.d(raw.stdDev),
            B.d(raw.sharpeRatio),
            B.d(raw.portfolioBeta) if raw.portfolioBeta is not None else None,  # type: ignore[arg-type]
            B.d(raw.dollarVar),
            B.d(raw.herfindahlIndex),
            B.d(raw.effectiveBets),
            B.d(raw.diversificationRatio) if raw.diversificationRatio is not None else None,  # type: ignore[arg-type]
            trades,
        )
