"""APV capital-structure scenario — float end-to-end (#491–495)."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Optional, Sequence

from func.dom.formula.native import apv as Apv
from func.dom.formula.native import cs_scenario as Cs
from func.dom.formula.native.cs_scenario import CsScenarioFloat


@dataclass(frozen=True, slots=True)
class ApvMetricsFloat:
    apvFull: float
    pvTaxShield: float
    pvDistressCost: float
    netApvAfterIndirect: float


@dataclass(frozen=True, slots=True)
class CsApvScenarioFloat:
    base: CsScenarioFloat
    apv: ApvMetricsFloat


def computeApvMetrics(
    ebit: float,
    firmValue: float,
    costOfDebt: float,
    taxRate: float,
    debt: float,
    unleveredFreeCashFlows: Sequence[float],
    unleveredCostOfCapital: float,
    shieldAndDistressDiscountRate: float,
    directDistressCostFraction: float = 0.0,
    indirectDistressCostPv: float = 0.0,
) -> ApvMetricsFloat:
    periods = len(unleveredFreeCashFlows)
    interest = float(costOfDebt) * float(debt)
    interestSchedule = [interest] * periods
    coverage = float("inf") if interest == 0 else float(ebit) / interest
    distressProb = Apv.distressProbabilityFromInterestCoverage(coverage)
    distressCost = Apv.directBankruptcyCost(firmValue, directDistressCostFraction)
    distressProbs = [distressProb] * periods
    distressCosts = [distressCost] * periods

    pvTaxShield = Apv.presentValueInterestTaxShieldSchedule(
        interestSchedule, taxRate, shieldAndDistressDiscountRate
    )
    pvDistress = Apv.presentValueDistressCostSchedule(
        distressProbs, distressCosts, shieldAndDistressDiscountRate
    )
    apvFull = Apv.adjustedPresentValueFull(
        unleveredCostOfCapital,
        unleveredFreeCashFlows,
        interestSchedule,
        taxRate,
        distressProbs,
        distressCosts,
        shieldAndDistressDiscountRate,
    )
    netApv = Apv.adjustedPresentValueWithIndirectDistress(apvFull, indirectDistressCostPv)
    return ApvMetricsFloat(apvFull, pvTaxShield, pvDistress, netApv)


def evaluateAtDebtWithApv(
    ebit: float,
    firmValue: float,
    sharesOutstanding: float,
    sharePrice: Optional[float],
    costOfDebt: float,
    taxRate: float,
    preferredDividends: float,
    riskFreeRate: float,
    unleveredBeta: float,
    marketReturn: float,
    targetDebt: float,
    baselineDebt: Optional[float],
    unleveredFreeCashFlows: Sequence[float],
    unleveredCostOfCapital: float,
    shieldAndDistressDiscountRate: float,
    directDistressCostFraction: float = 0.0,
    indirectDistressCostPv: float = 0.0,
    ebitda: Optional[float] = None,
) -> CsApvScenarioFloat:
    base = Cs.evaluateAtDebt(
        ebit,
        firmValue,
        sharesOutstanding,
        sharePrice,
        costOfDebt,
        taxRate,
        preferredDividends,
        riskFreeRate,
        unleveredBeta,
        marketReturn,
        targetDebt,
        baselineDebt,
        ebitda,
    )
    apv = computeApvMetrics(
        ebit,
        firmValue,
        costOfDebt,
        taxRate,
        targetDebt,
        unleveredFreeCashFlows,
        unleveredCostOfCapital,
        shieldAndDistressDiscountRate,
        directDistressCostFraction,
        indirectDistressCostPv,
    )
    return CsApvScenarioFloat(base, apv)


def apvDebtCapitalSweep(
    ebit: float,
    firmValue: float,
    sharesOutstanding: float,
    sharePrice: Optional[float],
    costOfDebt: float,
    taxRate: float,
    preferredDividends: float,
    riskFreeRate: float,
    unleveredBeta: float,
    marketReturn: float,
    baselineDebt: float,
    targetDebtLevels: Sequence[float],
    unleveredFreeCashFlows: Sequence[float],
    unleveredCostOfCapital: float,
    shieldAndDistressDiscountRate: float,
    directDistressCostFraction: float = 0.0,
    indirectDistressCostPv: float = 0.0,
    ebitda: Optional[float] = None,
) -> list[CsApvScenarioFloat]:
    return [
        evaluateAtDebtWithApv(
            ebit,
            firmValue,
            sharesOutstanding,
            sharePrice,
            costOfDebt,
            taxRate,
            preferredDividends,
            riskFreeRate,
            unleveredBeta,
            marketReturn,
            d,
            baselineDebt,
            unleveredFreeCashFlows,
            unleveredCostOfCapital,
            shieldAndDistressDiscountRate,
            directDistressCostFraction,
            indirectDistressCostPv,
            ebitda,
        )
        for d in targetDebtLevels
    ]


def findMaximumApvIndex(
    ebit: float,
    firmValue: float,
    costOfDebt: float,
    taxRate: float,
    targetDebtLevels: Sequence[float],
    unleveredFreeCashFlows: Sequence[float],
    unleveredCostOfCapital: float,
    shieldAndDistressDiscountRate: float,
    directDistressCostFraction: float = 0.0,
) -> int:
    """Rank by APV before indirect distress (parity with ``apvDebtSweep``)."""
    values = Apv.apvDebtSweep(
        unleveredCostOfCapital,
        unleveredFreeCashFlows,
        costOfDebt,
        taxRate,
        targetDebtLevels,
        firmValue,
        ebit,
        shieldAndDistressDiscountRate,
        directDistressCostFraction,
    )
    return max(range(len(values)), key=lambda i: values[i])
