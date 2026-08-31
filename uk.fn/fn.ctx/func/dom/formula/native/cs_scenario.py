"""Capital-structure scenario evaluate — float end-to-end (#486–490)."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Optional, Sequence

from func.dom.formula.native import scenario as S
from func.dom.formula.native.capital import capmExpectedReturn, leveredBeta
from func.dom.formula.native.leverage import (
    degreeOfFinancialLeverageAtPoint,
    debtToEbitda,
    interestCoverageRatio,
)


@dataclass(frozen=True, slots=True)
class CsScenarioFloat:
    debt: float
    equity: float
    debtToEquity: float
    debtWeight: float
    interestExpense: float
    interestCoverage: Optional[float]
    leveredBeta: float
    costOfEquity: float
    wacc: float
    eps: float
    dfl: float
    returnOnEquity: float
    debtToEbitda: Optional[float]
    distressProbability: float
    leveredFirmValue: float


@dataclass(frozen=True, slots=True)
class FinancingComparisonFloat:
    ebitIndifference: float
    epsPlanA: float
    epsPlanB: float
    higherEpsPlanAtCurrentEbit: str


def evaluateAtDebt(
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
    ebitda: Optional[float] = None,
) -> CsScenarioFloat:
    if targetDebt < 0 or targetDebt > firmValue:
        raise ValueError("debt in firm value range")

    equity = S.equityValueFromFirmValue(firmValue, targetDebt)
    de = S.debtToEquity(targetDebt, equity)
    interest = S.interestExpense(costOfDebt, targetDebt)

    shares = sharesOutstanding
    if sharePrice is not None and sharePrice > 0 and baselineDebt is not None:
        debtChange = targetDebt - baselineDebt
        if debtChange != 0:
            repurchased = S.sharesRepurchased(abs(debtChange), sharePrice)
            shares = (
                S.sharesAfterRepurchase(shares, repurchased)
                if debtChange > 0
                else shares + repurchased
            )

    betaL = leveredBeta(unleveredBeta, taxRate, de)
    re = capmExpectedReturn(riskFreeRate, betaL, marketReturn)
    wacc = S.waccDebtEquity(targetDebt, equity, costOfDebt, re, taxRate)
    eps = S.earningsPerShare(ebit, interest, taxRate, preferredDividends, shares)
    ni = S.netIncome(ebit, interest, taxRate, preferredDividends)
    dfl = degreeOfFinancialLeverageAtPoint(ebit, interest)
    roe = S.returnOnEquity(ni, equity)
    coverage = None if interest == 0 else interestCoverageRatio(ebit, interest)
    dEbitda = debtToEbitda(targetDebt, ebitda) if ebitda is not None else None
    distress = S.distressProbability(ebit, interest)
    vl = S.modiglianiMillerValueWithTaxes(firmValue, taxRate, targetDebt)

    return CsScenarioFloat(
        targetDebt,
        equity,
        de,
        S.debtWeight(targetDebt, equity),
        interest,
        coverage,
        betaL,
        re,
        wacc,
        eps,
        dfl,
        roe,
        dEbitda,
        distress,
        vl,
    )


def debtCapitalSweep(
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
    ebitda: Optional[float] = None,
) -> list[CsScenarioFloat]:
    return [
        evaluateAtDebt(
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
            ebitda,
        )
        for d in targetDebtLevels
    ]


def findMinimumWacc(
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
    ebitda: Optional[float] = None,
) -> tuple[int, CsScenarioFloat]:
    sweep = debtCapitalSweep(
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
        baselineDebt,
        targetDebtLevels,
        ebitda,
    )
    bestIdx = min(range(len(sweep)), key=lambda i: sweep[i].wacc)
    return bestIdx, sweep[bestIdx]


def compareFinancingPlans(
    ebit: float,
    taxRate: float,
    interestA: float,
    sharesA: float,
    prefA: float,
    nameA: str,
    interestB: float,
    sharesB: float,
    prefB: float,
    nameB: str,
) -> FinancingComparisonFloat:
    indifference = S.ebitEpsIndifferencePoint(interestA, sharesA, interestB, sharesB)
    epsA = S.earningsPerShare(ebit, interestA, taxRate, prefA, sharesA)
    epsB = S.earningsPerShare(ebit, interestB, taxRate, prefB, sharesB)
    preferred = nameA if epsA >= epsB else nameB
    return FinancingComparisonFloat(indifference, epsA, epsB, preferred)
