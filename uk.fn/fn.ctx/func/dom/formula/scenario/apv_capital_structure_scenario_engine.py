"""ApvCapitalStructureScenarioEngine — #491–495 via ``native.apv_scenario``."""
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
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import apv_scenario as K
from func.dom.formula.native import bridge as B
from func.dom.formula.native.apv_scenario import ApvMetricsFloat, CsApvScenarioFloat
from func.dom.formula.scenario.apv_scenario_overlay import ApvScenarioOverlay


class ApvCapitalStructureScenarioEngine:
    def __init__(self) -> None:
        raise TypeError("ApvCapitalStructureScenarioEngine is a static utility class")

    @dataclass(frozen=True, slots=True)
    class ApvMetrics:
        apvFull: Decimal
        pvTaxShield: Decimal
        pvDistressCost: Decimal
        netApvAfterIndirect: Decimal

    @dataclass(frozen=True, slots=True)
    class ApvWaccComparison:
        maximumApvScenario: CapitalStructureScenarioResult
        minimumWaccScenario: CapitalStructureScenarioResult

    @staticmethod
    def evaluateAtDebtWithApv(
        input: CapitalStructureScenarioInput,
        targetDebt: Decimal,
        baselineDebt: Decimal,
        apvOverlay: ApvScenarioOverlay,
        scenarioIndex: int,
        label: str,
    ) -> CapitalStructureScenarioResult:
        try:
            raw = K.evaluateAtDebtWithApv(
                float(input.ebit),
                float(input.firmValue),
                float(input.sharesOutstanding),
                float(input.sharePrice) if input.sharePrice is not None else None,
                float(input.costOfDebt),
                float(input.taxRate),
                float(input.preferredDividends),
                float(input.riskFreeRate),
                float(input.unleveredBeta),
                float(input.marketReturn),
                float(targetDebt),
                float(baselineDebt),
                B.fSeq(apvOverlay.unleveredFreeCashFlows),
                float(apvOverlay.unleveredCostOfCapital),
                float(apvOverlay.shieldAndDistressDiscountRate),
                float(apvOverlay.directDistressCostFraction),
                float(apvOverlay.indirectDistressCostPv),
                float(input.ebitda) if input.ebitda is not None else None,
            )
        except ValueError as ex:
            raise FormulaErrors.debtInFirmValueRange() from ex
        return ApvCapitalStructureScenarioEngine._toResult(raw, scenarioIndex, label)

    @staticmethod
    def apvDebtCapitalScenarios(
        input: CapitalStructureScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
        apvOverlay: ApvScenarioOverlay,
    ) -> list[CapitalStructureScenarioResult]:
        try:
            sweep = K.apvDebtCapitalSweep(
                float(input.ebit),
                float(input.firmValue),
                float(input.sharesOutstanding),
                float(input.sharePrice) if input.sharePrice is not None else None,
                float(input.costOfDebt),
                float(input.taxRate),
                float(input.preferredDividends),
                float(input.riskFreeRate),
                float(input.unleveredBeta),
                float(input.marketReturn),
                float(baselineDebt),
                B.fSeq(targetDebtLevels),
                B.fSeq(apvOverlay.unleveredFreeCashFlows),
                float(apvOverlay.unleveredCostOfCapital),
                float(apvOverlay.shieldAndDistressDiscountRate),
                float(apvOverlay.directDistressCostFraction),
                float(apvOverlay.indirectDistressCostPv),
                float(input.ebitda) if input.ebitda is not None else None,
            )
        except ValueError as ex:
            raise FormulaErrors.debtInFirmValueRange() from ex
        return [
            ApvCapitalStructureScenarioEngine._toResult(raw, i, f"apv-debt-{i}")
            for i, raw in enumerate(sweep)
        ]

    @staticmethod
    def findMaximumApvScenario(
        input: CapitalStructureScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
        apvOverlay: ApvScenarioOverlay,
    ) -> CapitalStructureScenarioResult:
        bestIdx = K.findMaximumApvIndex(
            float(input.ebit),
            float(input.firmValue),
            float(input.costOfDebt),
            float(input.taxRate),
            B.fSeq(targetDebtLevels),
            B.fSeq(apvOverlay.unleveredFreeCashFlows),
            float(apvOverlay.unleveredCostOfCapital),
            float(apvOverlay.shieldAndDistressDiscountRate),
            float(apvOverlay.directDistressCostFraction),
        )
        return ApvCapitalStructureScenarioEngine.evaluateAtDebtWithApv(
            input,
            targetDebtLevels[bestIdx],
            baselineDebt,
            apvOverlay,
            bestIdx,
            f"apv-debt-{bestIdx}",
        )

    @staticmethod
    def computeApvMetrics(
        input: CapitalStructureScenarioInput,
        debt: Decimal,
        overlay: ApvScenarioOverlay,
    ) -> "ApvCapitalStructureScenarioEngine.ApvMetrics":
        raw = K.computeApvMetrics(
            float(input.ebit),
            float(input.firmValue),
            float(input.costOfDebt),
            float(input.taxRate),
            float(debt),
            B.fSeq(overlay.unleveredFreeCashFlows),
            float(overlay.unleveredCostOfCapital),
            float(overlay.shieldAndDistressDiscountRate),
            float(overlay.directDistressCostFraction),
            float(overlay.indirectDistressCostPv),
        )
        return ApvCapitalStructureScenarioEngine._toMetrics(raw)

    @staticmethod
    def compareApvAndWaccOptima(
        input: CapitalStructureScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
        apvOverlay: ApvScenarioOverlay,
    ) -> "ApvCapitalStructureScenarioEngine.ApvWaccComparison":
        maxApv = ApvCapitalStructureScenarioEngine.findMaximumApvScenario(
            input, baselineDebt, targetDebtLevels, apvOverlay
        )
        minWacc = CapitalStructureScenarioEngine.findMinimumWaccScenario(
            input, baselineDebt, targetDebtLevels
        )
        return ApvCapitalStructureScenarioEngine.ApvWaccComparison(maxApv, minWacc)

    @staticmethod
    def _toMetrics(raw: ApvMetricsFloat) -> "ApvCapitalStructureScenarioEngine.ApvMetrics":
        return ApvCapitalStructureScenarioEngine.ApvMetrics(
            B.d(raw.apvFull),
            B.d(raw.pvTaxShield),
            B.d(raw.pvDistressCost),
            B.d(raw.netApvAfterIndirect),
        )

    @staticmethod
    def _toResult(
        raw: CsApvScenarioFloat, scenarioIndex: int, label: str
    ) -> CapitalStructureScenarioResult:
        base = CapitalStructureScenarioEngine._toResult(raw.base, scenarioIndex, label)
        apv = ApvCapitalStructureScenarioEngine._toMetrics(raw.apv)
        return CapitalStructureScenarioResult(
            base.scenarioIndex,
            base.label,
            base.debt,
            base.equity,
            base.debtToEquity,
            base.debtWeight,
            base.interestExpense,
            base.interestCoverage,
            base.leveredBeta,
            base.costOfEquity,
            base.wacc,
            base.eps,
            base.dfl,
            base.returnOnEquity,
            base.debtToEbitda,
            base.distressProbability,
            base.leveredFirmValue,
            apv.apvFull,
            apv.pvTaxShield,
            apv.pvDistressCost,
            apv.netApvAfterIndirect,
        )
