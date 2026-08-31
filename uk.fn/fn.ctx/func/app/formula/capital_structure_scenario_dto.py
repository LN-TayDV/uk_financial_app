"""CapitalStructureScenarioDto — app-layer DTOs for capital structure scenarios."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Optional, Union

from func.dom.formula.capitalstructure.capital_structure_scenario_engine import (
    CapitalStructureScenarioEngine,
)
from func.dom.formula.capitalstructure.capital_structure_scenario_input import (
    CapitalStructureScenarioInput,
)
from func.dom.formula.capitalstructure.capital_structure_scenario_result import (
    CapitalStructureScenarioResult,
)
from func.dom.formula.capitalstructure.financing_plan import FinancingPlan


class CapitalStructureScenarioDto:
    def __init__(self) -> None:
        raise TypeError("CapitalStructureScenarioDto is a static utility class")

    @staticmethod
    def toInput(
        request: "CapitalStructureScenarioDto.ScenarioInputRequest",
    ) -> "CapitalStructureScenarioDto.ScenarioInput":
        return CapitalStructureScenarioDto.ScenarioInput(
            request.ebit,
            request.firmValue,
            request.sharesOutstanding,
            request.sharePrice,
            request.costOfDebt,
            request.taxRate,
            request.preferredDividends if request.preferredDividends is not None else Decimal(0),
            request.riskFreeRate,
            request.unleveredBeta,
            request.marketReturn,
            request.ebitda,
        )

    @staticmethod
    def toDomain(input_: "CapitalStructureScenarioDto.ScenarioInput") -> CapitalStructureScenarioInput:
        return CapitalStructureScenarioInput(
            input_.ebit,
            input_.firmValue,
            input_.sharesOutstanding,
            input_.sharePrice,
            input_.costOfDebt,
            input_.taxRate,
            input_.preferredDividends,
            input_.riskFreeRate,
            input_.unleveredBeta,
            input_.marketReturn,
            input_.ebitda,
        )

    @staticmethod
    def fromDomain(
        result: Union[
            CapitalStructureScenarioResult,
            CapitalStructureScenarioEngine.FinancingComparisonResult,
        ],
    ):
        if isinstance(result, CapitalStructureScenarioEngine.FinancingComparisonResult):
            return CapitalStructureScenarioDto.FinancingComparisonResult(
                result.ebitIndifference,
                result.epsPlanA,
                result.epsPlanB,
                result.higherEpsPlanAtCurrentEbit,
            )
        return CapitalStructureScenarioDto.ScenarioResult(
            result.scenarioIndex,
            result.label,
            result.debt,
            result.equity,
            result.debtToEquity,
            result.debtWeight,
            result.interestExpense,
            result.interestCoverage,
            result.leveredBeta,
            result.costOfEquity,
            result.wacc,
            result.eps,
            result.dfl,
            result.returnOnEquity,
            result.debtToEbitda,
            result.distressProbability,
            result.leveredFirmValue,
            result.apvFull,
            result.pvTaxShield,
            result.pvDistressCost,
            result.netApvAfterIndirect,
        )

    @staticmethod
    def toDomainPlan(plan: "CapitalStructureScenarioDto.FinancingPlanRequest") -> FinancingPlan:
        return FinancingPlan(
            plan.name,
            plan.interestExpense,
            plan.sharesOutstanding,
            plan.preferredDividends if plan.preferredDividends is not None else Decimal(0),
        )

    @dataclass(frozen=True, slots=True)
    class ScenarioInputRequest:
        ebit: Decimal
        firmValue: Decimal
        sharesOutstanding: Decimal
        sharePrice: Decimal
        costOfDebt: Decimal
        taxRate: Decimal
        preferredDividends: Optional[Decimal]
        riskFreeRate: Decimal
        unleveredBeta: Decimal
        marketReturn: Decimal
        ebitda: Optional[Decimal]

    @dataclass(frozen=True, slots=True)
    class ScenarioInput:
        ebit: Decimal
        firmValue: Decimal
        sharesOutstanding: Decimal
        sharePrice: Decimal
        costOfDebt: Decimal
        taxRate: Decimal
        preferredDividends: Decimal
        riskFreeRate: Decimal
        unleveredBeta: Decimal
        marketReturn: Decimal
        ebitda: Optional[Decimal]

    @dataclass(frozen=True, slots=True)
    class ScenarioResult:
        scenarioIndex: int
        label: str
        debt: Decimal
        equity: Decimal
        debtToEquity: Decimal
        debtWeight: Decimal
        interestExpense: Decimal
        interestCoverage: Decimal
        leveredBeta: Decimal
        costOfEquity: Decimal
        wacc: Decimal
        eps: Decimal
        dfl: Decimal
        returnOnEquity: Decimal
        debtToEbitda: Optional[Decimal]
        distressProbability: Optional[Decimal]
        leveredFirmValue: Optional[Decimal]
        apvFull: Optional[Decimal]
        pvTaxShield: Optional[Decimal]
        pvDistressCost: Optional[Decimal]
        netApvAfterIndirect: Optional[Decimal]

    @dataclass(frozen=True, slots=True)
    class FinancingPlanRequest:
        name: str
        interestExpense: Decimal
        sharesOutstanding: Decimal
        preferredDividends: Optional[Decimal]

    @dataclass(frozen=True, slots=True)
    class FinancingComparisonResult:
        ebitIndifference: Decimal
        epsPlanA: Decimal
        epsPlanB: Decimal
        higherEpsPlanAtCurrentEbit: str
