"""International / macro kernels — numpy (#113–116, #376–384)."""
from __future__ import annotations

import numpy as np


def forwardPremium(forwardRate: float, spotRate: float) -> float:
    return float((forwardRate - spotRate) / spotRate)


def interestRateParityForward(
    spotRate: float, domesticRate: float, foreignRate: float
) -> float:
    return float(spotRate * (1.0 + domesticRate) / (1.0 + foreignRate))


def purchasingPowerParitySpot(
    baseSpot: float, domesticInflation: float, foreignInflation: float
) -> float:
    return float(baseSpot * (1.0 + domesticInflation) / (1.0 + foreignInflation))


def crossRate(rateAb: float, rateBc: float) -> float:
    return float(rateAb * rateBc)


def fisherExactRealRate(nominalRate: float, inflationRate: float) -> float:
    return float((1.0 + nominalRate) / (1.0 + inflationRate) - 1.0)


def interestRateParityForwardContinuous(
    spot: float, domesticRate: float, foreignRate: float, time: float
) -> float:
    return float(spot * np.exp((domesticRate - foreignRate) * time))


def gdpDeflator(nominalGdp: float, realGdp: float) -> float:
    return float(nominalGdp / realGdp)


def inflationRate(currentCpi: float, priorCpi: float) -> float:
    return float((currentCpi - priorCpi) / priorCpi)


def moneyMultiplier(reserveRequirementRatio: float) -> float:
    return float(1.0 / reserveRequirementRatio)


def priceElasticityOfDemand(
    percentChangeQuantity: float, percentChangePrice: float
) -> float:
    return float(percentChangeQuantity / percentChangePrice)


def incomeElasticity(
    percentChangeQuantity: float, percentChangeIncome: float
) -> float:
    return float(percentChangeQuantity / percentChangeIncome)


def taylorRuleTargetRate(
    neutralRate: float,
    currentInflation: float,
    targetInflation: float,
    outputGap: float,
) -> float:
    inflationGap = currentInflation - targetInflation
    return float(neutralRate + currentInflation + 0.5 * inflationGap + 0.5 * outputGap)


def unemploymentRate(unemployed: float, laborForce: float) -> float:
    return float(unemployed / laborForce)


def marginalPropensityToConsume(changeConsumption: float, changeIncome: float) -> float:
    return float(changeConsumption / changeIncome)


def marginalPropensityToSave(mpc: float) -> float:
    return float(1.0 - mpc)
