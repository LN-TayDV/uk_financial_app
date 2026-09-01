"""EsgCarbonFormulas — ESG & carbon (#296–305) via ``native.esg``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.native import bridge as B
from func.dom.formula.native import esg as K


class EsgCarbonFormulas:
    def __init__(self) -> None:
        raise TypeError("EsgCarbonFormulas is a static utility class")

    @staticmethod
    def carbonCost(emissionsTonnesCo2e: Decimal, carbonPricePerTonne: Decimal) -> Decimal:
        return B.dCall(K.carbonCost, emissionsTonnesCo2e, carbonPricePerTonne)

    @staticmethod
    def carbonIntensity(emissionsTonnesCo2e: Decimal, revenue: Decimal) -> Decimal:
        return B.dCall(K.carbonIntensity, emissionsTonnesCo2e, revenue)

    @staticmethod
    def emissionsReductionValue(reducedEmissionsTonnes: Decimal, carbonPricePerTonne: Decimal) -> Decimal:
        return B.dCall(K.emissionsReductionValue, reducedEmissionsTonnes, carbonPricePerTonne)

    @staticmethod
    def shadowCarbonCostNpv(annualEmissions: Decimal, carbonPrice: Decimal, discountRate: Decimal,
                            years: int) -> Decimal:
        return B.dCall(K.shadowCarbonCostNpv, annualEmissions, carbonPrice, discountRate, years)

    @staticmethod
    def esgAdjustedDiscountRate(baseDiscountRate: Decimal, esgPremium: Decimal) -> Decimal:
        return B.dCall(K.esgAdjustedDiscountRate, baseDiscountRate, esgPremium)

    @staticmethod
    def greenCapexShare(greenCapex: Decimal, totalCapex: Decimal) -> Decimal:
        return B.dCall(K.greenCapexShare, greenCapex, totalCapex)

    @staticmethod
    def transitionRiskExposure(emissionsTonnes: Decimal, carbonPriceShock: Decimal) -> Decimal:
        return B.dCall(K.transitionRiskExposure, emissionsTonnes, carbonPriceShock)

    @staticmethod
    def physicalRiskProvision(expectedLoss: Decimal, scenarioWeight: Decimal) -> Decimal:
        return B.dCall(K.physicalRiskProvision, expectedLoss, scenarioWeight)

    @staticmethod
    def esgLinkedKpiPayout(basePayment: Decimal, sensitivity: Decimal, kpiOutperformance: Decimal) -> Decimal:
        return B.dCall(K.esgLinkedKpiPayout, basePayment, sensitivity, kpiOutperformance)

    @staticmethod
    def carbonAdjustedProjectNpvPenalty(projectNpv: Decimal, lifetimeEmissions: Decimal,
                                        internalCarbonPrice: Decimal) -> Decimal:
        return B.dCall(K.carbonAdjustedProjectNpvPenalty, projectNpv, lifetimeEmissions, internalCarbonPrice)
