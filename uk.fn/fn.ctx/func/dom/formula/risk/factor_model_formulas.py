"""FactorModelFormulas — #451–455 via ``native.factor``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import bridge as B
from func.dom.formula.native import factor as K


class FactorModelFormulas:
    def __init__(self) -> None:
        raise TypeError("FactorModelFormulas is a static utility class")

    @staticmethod
    def famaFrenchFiveFactorReturn(
        riskFree: Decimal,
        marketRiskPremium: Decimal,
        smbPremium: Decimal,
        hmlPremium: Decimal,
        rmwPremium: Decimal,
        cmaPremium: Decimal,
        betaMarket: Decimal,
        betaSize: Decimal,
        betaValue: Decimal,
        betaProfitability: Decimal,
        betaInvestment: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.famaFrenchFiveFactorReturn,
            riskFree,
            marketRiskPremium,
            smbPremium,
            hmlPremium,
            rmwPremium,
            cmaPremium,
            betaMarket,
            betaSize,
            betaValue,
            betaProfitability,
            betaInvestment,
        )

    @staticmethod
    def famaFrenchSixFactorWithMomentum(
        riskFree: Decimal,
        marketRiskPremium: Decimal,
        smbPremium: Decimal,
        hmlPremium: Decimal,
        rmwPremium: Decimal,
        cmaPremium: Decimal,
        momentumPremium: Decimal,
        betaMarket: Decimal,
        betaSize: Decimal,
        betaValue: Decimal,
        betaProfitability: Decimal,
        betaInvestment: Decimal,
        betaMomentum: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.famaFrenchSixFactorWithMomentum,
            riskFree,
            marketRiskPremium,
            smbPremium,
            hmlPremium,
            rmwPremium,
            cmaPremium,
            momentumPremium,
            betaMarket,
            betaSize,
            betaValue,
            betaProfitability,
            betaInvestment,
            betaMomentum,
        )

    @staticmethod
    def factorContribution(beta: Decimal, factorPremium: Decimal) -> Decimal:
        return B.dCall(K.factorContribution, beta, factorPremium)

    @staticmethod
    def activeFactorReturn(
        factorBetas: Sequence[Decimal], factorPremiums: Sequence[Decimal]
    ) -> Decimal:
        try:
            return B.dCall(K.activeFactorReturn, factorBetas, factorPremiums)
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def multiFactorExpectedReturn(
        riskFree: Decimal,
        factorBetas: Sequence[Decimal],
        factorPremiums: Sequence[Decimal],
    ) -> Decimal:
        try:
            return B.dCall(
                K.multiFactorExpectedReturn, riskFree, factorBetas, factorPremiums
            )
        except ValueError as ex:
            raise FormulaErrors.arrayLengthMismatch() from ex

    @staticmethod
    def olsFactorBetas(
        assetExcessReturns: Sequence[Decimal],
        factorMatrix: Sequence[Sequence[Decimal]],
    ) -> list[Decimal]:
        """Extra: OLS factor loadings (numpy.linalg.lstsq)."""
        return B.dCallList(K.olsFactorBetas, assetExcessReturns, factorMatrix)
