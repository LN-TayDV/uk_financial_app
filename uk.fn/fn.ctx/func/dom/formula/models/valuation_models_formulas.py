"""ValuationModelsFormulas — #226–245 via ``native.valuation``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.native import bridge as B
from func.dom.formula.native import valuation as K


class ValuationModelsFormulas:
    def __init__(self) -> None:
        raise TypeError("ValuationModelsFormulas is a static utility class")

    @staticmethod
    def adjustedPresentValue(
        unleveredNpv: Decimal, pvTaxShields: Decimal, pvDistressCosts: Decimal
    ) -> Decimal:
        return B.dCall(K.adjustedPresentValue, unleveredNpv, pvTaxShields, pvDistressCosts)

    @staticmethod
    def unleveredFirmValue(
        unleveredCostOfCapital: Decimal, ufcf: Sequence[Decimal]
    ) -> Decimal:
        return B.d(K.unleveredFirmValue(float(unleveredCostOfCapital), B.fSeq(ufcf)))

    @staticmethod
    def waccEnterpriseValue(
        wacc: Decimal, fcffFlows: Sequence[Decimal], terminalValue: Decimal
    ) -> Decimal:
        return B.d(
            K.waccEnterpriseValue(float(wacc), B.fSeq(fcffFlows), float(terminalValue))
        )

    @staticmethod
    def terminalValueExitMultiple(
        finalYearMetric: Decimal, exitMultiple: Decimal
    ) -> Decimal:
        return B.dCall(K.terminalValueExitMultiple, finalYearMetric, exitMultiple)

    @staticmethod
    def twoStageDcfValue(
        discountRate: Decimal,
        explicitFlows: Sequence[Decimal],
        terminalFcff: Decimal,
        perpetualGrowth: Decimal,
    ) -> Decimal:
        return B.d(
            K.twoStageDcfValue(
                float(discountRate),
                B.fSeq(explicitFlows),
                float(terminalFcff),
                float(perpetualGrowth),
            )
        )

    @staticmethod
    def modiglianiMillerValueWithTaxes(
        unleveredValue: Decimal, taxRate: Decimal, debt: Decimal
    ) -> Decimal:
        return B.dCall(K.modiglianiMillerValueWithTaxes, unleveredValue, taxRate, debt)

    @staticmethod
    def hamadaReleverBeta(
        unleveredBeta: Decimal, taxRate: Decimal, debtToEquity: Decimal
    ) -> Decimal:
        return B.dCall(K.hamadaReleverBeta, unleveredBeta, taxRate, debtToEquity)

    @staticmethod
    def economicSpread(roic: Decimal, wacc: Decimal) -> Decimal:
        return B.dCall(K.economicSpread, roic, wacc)

    @staticmethod
    def returnOnInvestedCapital(nopat: Decimal, investedCapital: Decimal) -> Decimal:
        return B.dCall(K.returnOnInvestedCapital, nopat, investedCapital)

    @staticmethod
    def investedCapital(debt: Decimal, equity: Decimal, cash: Decimal) -> Decimal:
        return B.dCall(K.investedCapital, debt, equity, cash)

    @staticmethod
    def altmanZScorePublic(
        workingCapitalToAssets: Decimal,
        retainedEarningsToAssets: Decimal,
        ebitToAssets: Decimal,
        marketEquityToLiabilities: Decimal,
        salesToAssets: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.altmanZScorePublic,
            workingCapitalToAssets,
            retainedEarningsToAssets,
            ebitToAssets,
            marketEquityToLiabilities,
            salesToAssets,
        )

    @staticmethod
    def epsAccretionDilutionPercent(
        proFormaEps: Decimal, acquirerStandaloneEps: Decimal
    ) -> Decimal:
        return B.dCall(K.epsAccretionDilutionPercent, proFormaEps, acquirerStandaloneEps)

    @staticmethod
    def synergyNpv(pvSynergies: Decimal, acquisitionPremium: Decimal) -> Decimal:
        return B.dCall(K.synergyNpv, pvSynergies, acquisitionPremium)

    @staticmethod
    def lboMultipleOnInvestedCapital(
        exitEquity: Decimal, equityInvested: Decimal
    ) -> Decimal:
        return B.dCall(K.lboMultipleOnInvestedCapital, exitEquity, equityInvested)

    @staticmethod
    def realOptionExpansionValue(
        expansionNpv: Decimal, successProbability: Decimal
    ) -> Decimal:
        return B.dCall(K.realOptionExpansionValue, expansionNpv, successProbability)

    @staticmethod
    def ddmTwoStageTerminalValue(
        dividendAtSwitch: Decimal, requiredReturn: Decimal, stableGrowth: Decimal
    ) -> Decimal:
        return B.dCall(K.ddmTwoStageTerminalValue, dividendAtSwitch, requiredReturn, stableGrowth)

    @staticmethod
    def flowToEquityNpv(costOfEquity: Decimal, fcfeFlows: Sequence[Decimal]) -> Decimal:
        return B.d(K.flowToEquityNpv(float(costOfEquity), B.fSeq(fcfeFlows)))

    @staticmethod
    def unleveredCostOfEquity(
        riskFree: Decimal, unleveredBeta: Decimal, marketReturn: Decimal
    ) -> Decimal:
        return B.dCall(K.unleveredCostOfEquity, riskFree, unleveredBeta, marketReturn)

    @staticmethod
    def taxAdjustedCostOfEquity(
        pretaxRequiredReturn: Decimal, effectivePersonalTaxOnEquity: Decimal
    ) -> Decimal:
        return B.dCall(
            K.taxAdjustedCostOfEquity, pretaxRequiredReturn, effectivePersonalTaxOnEquity
        )

    @staticmethod
    def impliedCreditSpread(riskFree: Decimal, yieldToMaturity: Decimal) -> Decimal:
        return B.dCall(K.impliedCreditSpread, riskFree, yieldToMaturity)
