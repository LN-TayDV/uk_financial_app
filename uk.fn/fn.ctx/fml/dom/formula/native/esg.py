"""ESG / carbon kernels — numpy (#296–305)."""
from __future__ import annotations

import numpy as np


def carbonCost(emissionsTonnesCo2e: float, carbonPricePerTonne: float) -> float:
    return float(emissionsTonnesCo2e * carbonPricePerTonne)


def carbonIntensity(emissionsTonnesCo2e: float, revenue: float) -> float:
    return float(emissionsTonnesCo2e / revenue)


def emissionsReductionValue(
    reducedEmissionsTonnes: float, carbonPricePerTonne: float
) -> float:
    return carbonCost(reducedEmissionsTonnes, carbonPricePerTonne)


def shadowCarbonCostNpv(
    annualEmissions: float, carbonPrice: float, discountRate: float, years: int
) -> float:
    annualCost = carbonCost(annualEmissions, carbonPrice)
    t = np.arange(1, years + 1, dtype=np.float64)
    return float(np.sum(annualCost / np.power(1.0 + discountRate, t)))


def esgAdjustedDiscountRate(baseDiscountRate: float, esgPremium: float) -> float:
    return float(baseDiscountRate + esgPremium)


def greenCapexShare(greenCapex: float, totalCapex: float) -> float:
    return float(greenCapex / totalCapex)


def transitionRiskExposure(emissionsTonnes: float, carbonPriceShock: float) -> float:
    return float(emissionsTonnes * carbonPriceShock)


def physicalRiskProvision(expectedLoss: float, scenarioWeight: float) -> float:
    return float(expectedLoss * scenarioWeight)


def esgLinkedKpiPayout(
    basePayment: float, sensitivity: float, kpiOutperformance: float
) -> float:
    return float(basePayment * (1.0 + sensitivity * kpiOutperformance))


def carbonAdjustedProjectNpvPenalty(
    projectNpv: float, lifetimeEmissions: float, internalCarbonPrice: float
) -> float:
    return float(projectNpv - carbonCost(lifetimeEmissions, internalCarbonPrice))
