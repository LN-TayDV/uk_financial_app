"""Valuation model kernels — numpy (#226–245)."""
from __future__ import annotations

from typing import Sequence

import numpy as np

from func.dom.formula.native.apv import adjustedPresentValue, unleveredFirmValue


def enterpriseValueFromFcff(
    wacc: float, fcffFlows: Sequence[float], terminalValue: float
) -> float:
    flows = np.asarray(list(fcffFlows), dtype=np.float64)
    if flows.size == 0:
        return float(terminalValue)
    t = np.arange(1, flows.size + 1, dtype=np.float64)
    pvFlows = float(np.sum(flows / np.power(1.0 + wacc, t)))
    pvTerminal = float(terminalValue / np.power(1.0 + wacc, flows.size))
    return float(pvFlows + pvTerminal)


def waccEnterpriseValue(
    wacc: float, fcffFlows: Sequence[float], terminalValue: float
) -> float:
    return enterpriseValueFromFcff(wacc, fcffFlows, terminalValue)


def terminalValueExitMultiple(finalYearMetric: float, exitMultiple: float) -> float:
    return float(finalYearMetric * exitMultiple)


def twoStageDcfValue(
    discountRate: float,
    explicitFlows: Sequence[float],
    terminalFcff: float,
    perpetualGrowth: float,
) -> float:
    tv = terminalFcff / (discountRate - perpetualGrowth)
    return enterpriseValueFromFcff(discountRate, explicitFlows, tv)


def modiglianiMillerValueWithTaxes(
    unleveredValue: float, taxRate: float, debt: float
) -> float:
    return float(unleveredValue + taxRate * debt)


def hamadaReleverBeta(
    unleveredBeta: float, taxRate: float, debtToEquity: float
) -> float:
    return float(unleveredBeta * (1.0 + (1.0 - taxRate) * debtToEquity))


def economicSpread(roic: float, wacc: float) -> float:
    return float(roic - wacc)


def returnOnInvestedCapital(nopat: float, investedCapital: float) -> float:
    return float(nopat / investedCapital)


def investedCapital(debt: float, equity: float, cash: float) -> float:
    return float(debt + equity - cash)


def altmanZScorePublic(
    workingCapitalToAssets: float,
    retainedEarningsToAssets: float,
    ebitToAssets: float,
    marketEquityToLiabilities: float,
    salesToAssets: float,
) -> float:
    x = np.asarray(
        [
            workingCapitalToAssets,
            retainedEarningsToAssets,
            ebitToAssets,
            marketEquityToLiabilities,
            salesToAssets,
        ],
        dtype=np.float64,
    )
    c = np.asarray([1.2, 1.4, 3.3, 0.6, 1.0], dtype=np.float64)
    return float(c @ x)


def epsAccretionDilutionPercent(
    proFormaEps: float, acquirerStandaloneEps: float
) -> float:
    return float((proFormaEps - acquirerStandaloneEps) / acquirerStandaloneEps)


def synergyNpv(pvSynergies: float, acquisitionPremium: float) -> float:
    return float(pvSynergies - acquisitionPremium)


def lboMultipleOnInvestedCapital(exitEquity: float, equityInvested: float) -> float:
    return float(exitEquity / equityInvested)


def realOptionExpansionValue(expansionNpv: float, successProbability: float) -> float:
    return float(expansionNpv * successProbability)


def ddmTwoStageTerminalValue(
    dividendAtSwitch: float, requiredReturn: float, stableGrowth: float
) -> float:
    return float(dividendAtSwitch / (requiredReturn - stableGrowth))


def flowToEquityNpv(costOfEquity: float, fcfeFlows: Sequence[float]) -> float:
    flows = np.asarray(list(fcfeFlows), dtype=np.float64)
    if flows.size == 0:
        return 0.0
    t = np.arange(1, flows.size + 1, dtype=np.float64)
    return float(np.sum(flows / np.power(1.0 + costOfEquity, t)))


def unleveredCostOfEquity(
    riskFree: float, unleveredBeta: float, marketReturn: float
) -> float:
    return float(riskFree + unleveredBeta * (marketReturn - riskFree))


def taxAdjustedCostOfEquity(
    pretaxRequiredReturn: float, effectivePersonalTaxOnEquity: float
) -> float:
    return float(pretaxRequiredReturn / (1.0 - effectivePersonalTaxOnEquity))


def impliedCreditSpread(riskFree: float, yieldToMaturity: float) -> float:
    return float(yieldToMaturity - riskFree)


__all__ = [
    "adjustedPresentValue",
    "unleveredFirmValue",
    "enterpriseValueFromFcff",
    "waccEnterpriseValue",
    "terminalValueExitMultiple",
    "twoStageDcfValue",
    "modiglianiMillerValueWithTaxes",
    "hamadaReleverBeta",
    "economicSpread",
    "returnOnInvestedCapital",
    "investedCapital",
    "altmanZScorePublic",
    "epsAccretionDilutionPercent",
    "synergyNpv",
    "lboMultipleOnInvestedCapital",
    "realOptionExpansionValue",
    "ddmTwoStageTerminalValue",
    "flowToEquityNpv",
    "unleveredCostOfEquity",
    "taxAdjustedCostOfEquity",
    "impliedCreditSpread",
]
