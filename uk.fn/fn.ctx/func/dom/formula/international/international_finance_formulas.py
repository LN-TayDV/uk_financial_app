"""InternationalFinanceFormulas — #113–116, #376–384 via ``native.international``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import international as K


class InternationalFinanceFormulas:
    def __init__(self) -> None:
        raise TypeError("InternationalFinanceFormulas is a static utility class")

    @staticmethod
    def forwardPremium(forwardRate: Decimal, spotRate: Decimal) -> Decimal:
        return B.dCall(K.forwardPremium, forwardRate, spotRate)

    @staticmethod
    def interestRateParityForward(
        spotRate: Decimal, domesticRate: Decimal, foreignRate: Decimal
    ) -> Decimal:
        return B.dCall(K.interestRateParityForward, spotRate, domesticRate, foreignRate)

    @staticmethod
    def purchasingPowerParitySpot(
        baseSpot: Decimal, domesticInflation: Decimal, foreignInflation: Decimal
    ) -> Decimal:
        return B.dCall(
            K.purchasingPowerParitySpot, baseSpot, domesticInflation, foreignInflation
        )

    @staticmethod
    def crossRate(rateAb: Decimal, rateBc: Decimal) -> Decimal:
        return B.dCall(K.crossRate, rateAb, rateBc)

    @staticmethod
    def fisherExactRealRate(nominalRate: Decimal, inflationRate: Decimal) -> Decimal:
        return B.dCall(K.fisherExactRealRate, nominalRate, inflationRate)

    @staticmethod
    def interestRateParityForwardContinuous(
        spot: Decimal,
        domesticRate: Decimal,
        foreignRate: Decimal,
        time: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.interestRateParityForwardContinuous, spot, domesticRate, foreignRate, time
        )

    @staticmethod
    def gdpDeflator(nominalGdp: Decimal, realGdp: Decimal) -> Decimal:
        return B.dCall(K.gdpDeflator, nominalGdp, realGdp)

    @staticmethod
    def inflationRate(currentCpi: Decimal, priorCpi: Decimal) -> Decimal:
        return B.dCall(K.inflationRate, currentCpi, priorCpi)

    @staticmethod
    def moneyMultiplier(reserveRequirementRatio: Decimal) -> Decimal:
        return B.dCall(K.moneyMultiplier, reserveRequirementRatio)

    @staticmethod
    def priceElasticityOfDemand(
        percentChangeQuantity: Decimal, percentChangePrice: Decimal
    ) -> Decimal:
        return B.dCall(K.priceElasticityOfDemand, percentChangeQuantity, percentChangePrice)

    @staticmethod
    def incomeElasticity(
        percentChangeQuantity: Decimal, percentChangeIncome: Decimal
    ) -> Decimal:
        return B.dCall(K.incomeElasticity, percentChangeQuantity, percentChangeIncome)

    @staticmethod
    def taylorRuleTargetRate(
        neutralRate: Decimal,
        currentInflation: Decimal,
        targetInflation: Decimal,
        outputGap: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.taylorRuleTargetRate,
            neutralRate,
            currentInflation,
            targetInflation,
            outputGap,
        )

    @staticmethod
    def unemploymentRate(unemployed: Decimal, laborForce: Decimal) -> Decimal:
        return B.dCall(K.unemploymentRate, unemployed, laborForce)

    @staticmethod
    def marginalPropensityToConsume(
        changeConsumption: Decimal, changeIncome: Decimal
    ) -> Decimal:
        return B.dCall(K.marginalPropensityToConsume, changeConsumption, changeIncome)

    @staticmethod
    def marginalPropensityToSave(mpc: Decimal) -> Decimal:
        return B.dCall(K.marginalPropensityToSave, mpc)
