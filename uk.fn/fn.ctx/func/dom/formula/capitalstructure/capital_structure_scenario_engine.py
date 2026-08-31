"""CapitalStructureScenarioEngine — #486–490 via ``native.cs_scenario``."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Optional, Sequence

from func.dom.formula.capitalstructure.capital_structure_scenario_input import (
    CapitalStructureScenarioInput,
)
from func.dom.formula.capitalstructure.capital_structure_scenario_result import (
    CapitalStructureScenarioResult,
)
from func.dom.formula.capitalstructure.financing_plan import FinancingPlan
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import bridge as B
from func.dom.formula.native import cs_scenario as K
from func.dom.formula.native.cs_scenario import CsScenarioFloat


class CapitalStructureScenarioEngine:
    def __init__(self) -> None:
        raise TypeError("CapitalStructureScenarioEngine is a static utility class")

    @dataclass(frozen=True, slots=True)
    class FinancingComparisonResult:
        ebitIndifference: Decimal
        epsPlanA: Decimal
        epsPlanB: Decimal
        higherEpsPlanAtCurrentEbit: str

    @staticmethod
    def evaluateAtDebt(
        input: CapitalStructureScenarioInput,
        targetDebt: Decimal,
        baselineDebt: Optional[Decimal],
        scenarioIndex: int,
        label: str,
    ) -> CapitalStructureScenarioResult:
        try:
            raw = K.evaluateAtDebt(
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
                float(baselineDebt) if baselineDebt is not None else None,
                float(input.ebitda) if input.ebitda is not None else None,
            )
        except ValueError as ex:
            raise FormulaErrors.debtInFirmValueRange() from ex
        return CapitalStructureScenarioEngine._toResult(raw, scenarioIndex, label)

    @staticmethod
    def debtCapitalScenarios(
        input: CapitalStructureScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
    ) -> list[CapitalStructureScenarioResult]:
        try:
            sweep = K.debtCapitalSweep(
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
                float(input.ebitda) if input.ebitda is not None else None,
            )
        except ValueError as ex:
            raise FormulaErrors.debtInFirmValueRange() from ex
        return [
            CapitalStructureScenarioEngine._toResult(raw, i, f"debt-{i}")
            for i, raw in enumerate(sweep)
        ]

    @staticmethod
    def ebitStressScenarios(
        input: CapitalStructureScenarioInput,
        fixedDebt: Decimal,
        baselineDebt: Decimal,
        ebitLevels: Sequence[Decimal],
    ) -> list[CapitalStructureScenarioResult]:
        results: list[CapitalStructureScenarioResult] = []
        for i, ebit in enumerate(ebitLevels):
            stressed = CapitalStructureScenarioInput(
                ebit,
                input.firmValue,
                input.sharesOutstanding,
                input.sharePrice,
                input.costOfDebt,
                input.taxRate,
                input.preferredDividends,
                input.riskFreeRate,
                input.unleveredBeta,
                input.marketReturn,
                input.ebitda,
            )
            results.append(
                CapitalStructureScenarioEngine.evaluateAtDebt(
                    stressed, fixedDebt, baselineDebt, i, f"ebit-{i}"
                )
            )
        return results

    @staticmethod
    def findMinimumWaccScenario(
        input: CapitalStructureScenarioInput,
        baselineDebt: Decimal,
        targetDebtLevels: Sequence[Decimal],
    ) -> CapitalStructureScenarioResult:
        try:
            idx, raw = K.findMinimumWacc(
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
                float(input.ebitda) if input.ebitda is not None else None,
            )
        except ValueError as ex:
            raise FormulaErrors.debtInFirmValueRange() from ex
        return CapitalStructureScenarioEngine._toResult(raw, idx, f"debt-{idx}")

    @staticmethod
    def compareFinancingPlans(
        ebit: Decimal,
        taxRate: Decimal,
        planA: FinancingPlan,
        planB: FinancingPlan,
    ) -> "CapitalStructureScenarioEngine.FinancingComparisonResult":
        raw = K.compareFinancingPlans(
            float(ebit),
            float(taxRate),
            float(planA.interestExpense),
            float(planA.sharesOutstanding),
            float(planA.preferredDividends),
            planA.name,
            float(planB.interestExpense),
            float(planB.sharesOutstanding),
            float(planB.preferredDividends),
            planB.name,
        )
        return CapitalStructureScenarioEngine.FinancingComparisonResult(
            B.d(raw.ebitIndifference),
            B.d(raw.epsPlanA),
            B.d(raw.epsPlanB),
            raw.higherEpsPlanAtCurrentEbit,
        )

    @staticmethod
    def _toResult(
        raw: CsScenarioFloat, scenarioIndex: int, label: str
    ) -> CapitalStructureScenarioResult:
        return CapitalStructureScenarioResult(
            scenarioIndex,
            label,
            B.d(raw.debt),
            B.d(raw.equity),
            B.d(raw.debtToEquity),
            B.d(raw.debtWeight),
            B.d(raw.interestExpense),
            B.d(raw.interestCoverage) if raw.interestCoverage is not None else None,  # type: ignore[arg-type]
            B.d(raw.leveredBeta),
            B.d(raw.costOfEquity),
            B.d(raw.wacc),
            B.d(raw.eps),
            B.d(raw.dfl),
            B.d(raw.returnOnEquity),
            B.d(raw.debtToEbitda) if raw.debtToEbitda is not None else None,
            B.d(raw.distressProbability),
            B.d(raw.leveredFirmValue),
            None,
            None,
            None,
            None,
        )

    @staticmethod
    def _validateDebt(firmValue: Decimal, debt: Decimal) -> None:
        if debt < 0 or debt > firmValue:
            raise FormulaErrors.debtInFirmValueRange()
