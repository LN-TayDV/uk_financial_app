"""CreditRiskFormulas — #256–265 via ``native.credit``."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.models.valuation_models_formulas import (
    ValuationModelsFormulas,
)
from func.dom.formula.native import bridge as B
from func.dom.formula.native import credit as K


class CreditRiskFormulas:
    def __init__(self) -> None:
        raise TypeError("CreditRiskFormulas is a static utility class")

    @staticmethod
    def altmanZScorePrivate(
        workingCapitalToAssets: Decimal,
        retainedEarningsToAssets: Decimal,
        ebitToAssets: Decimal,
        bookEquityToLiabilities: Decimal,
        salesToAssets: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.altmanZScorePrivate,
            workingCapitalToAssets,
            retainedEarningsToAssets,
            ebitToAssets,
            bookEquityToLiabilities,
            salesToAssets,
        )

    @staticmethod
    def altmanZScoreEmerging(
        workingCapitalToAssets: Decimal,
        retainedEarningsToAssets: Decimal,
        ebitToAssets: Decimal,
        bookEquityToLiabilities: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.altmanZScoreEmerging,
            workingCapitalToAssets,
            retainedEarningsToAssets,
            ebitToAssets,
            bookEquityToLiabilities,
        )

    @staticmethod
    def altmanZScorePublicManufacturing(
        workingCapitalToAssets: Decimal,
        retainedEarningsToAssets: Decimal,
        ebitToAssets: Decimal,
        marketEquityToLiabilities: Decimal,
        salesToAssets: Decimal,
    ) -> Decimal:
        return ValuationModelsFormulas.altmanZScorePublic(
            workingCapitalToAssets,
            retainedEarningsToAssets,
            ebitToAssets,
            marketEquityToLiabilities,
            salesToAssets,
        )

    @staticmethod
    def isDistressZone(zScore: Decimal) -> bool:
        return K.isDistressZone(float(zScore))

    @staticmethod
    def mertonDistanceToDefault(
        assetValue: Decimal,
        debtFaceValue: Decimal,
        assetVolatility: Decimal,
        riskFreeRate: Decimal,
        timeHorizonYears: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.mertonDistanceToDefault,
            assetValue,
            debtFaceValue,
            assetVolatility,
            riskFreeRate,
            timeHorizonYears,
        )

    @staticmethod
    def mertonDefaultProbability(distanceToDefault: Decimal) -> Decimal:
        return B.dCall(K.mertonDefaultProbability, distanceToDefault)

    @staticmethod
    def expectedLoss(
        probabilityOfDefault: Decimal,
        lossGivenDefault: Decimal,
        exposureAtDefault: Decimal,
    ) -> Decimal:
        return B.dCall(K.expectedLoss, probabilityOfDefault, lossGivenDefault, exposureAtDefault)

    @staticmethod
    def creditValueAtRiskParametric(
        expectedLoss: Decimal, exposureVolatility: Decimal, zScore: Decimal
    ) -> Decimal:
        return B.dCall(K.creditValueAtRiskParametric, expectedLoss, exposureVolatility, zScore)

    @staticmethod
    def impliedProbabilityOfDefault(
        creditSpread: Decimal, recoveryRate: Decimal
    ) -> Decimal:
        return B.dCall(K.impliedProbabilityOfDefault, creditSpread, recoveryRate)

    @staticmethod
    def pitPdFromTtc(ttcPd: Decimal, economicAdjustmentFactor: Decimal) -> Decimal:
        return B.dCall(K.pitPdFromTtc, ttcPd, economicAdjustmentFactor)
