"""CostOfCapitalFormulas — #83–90 via ``native.capital``."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Optional

from func.dom.formula.native import bridge as B
from func.dom.formula.native import capital as K


@dataclass(frozen=True, slots=True)
class WaccLeaseAdjustedResult:
    """G-07 result: WACC with IFRS16 lease debt included in total debt."""
    wacc_incl_lease: Decimal
    total_debt: Decimal
    total_capital: Decimal
    equity_weight: Decimal
    debt_weight_incl_lease: Decimal
    lease_weight: Decimal


class CostOfCapitalFormulas:
    def __init__(self) -> None:
        raise TypeError("CostOfCapitalFormulas is a static utility class")

    @staticmethod
    def costOfDebt(interest: Decimal, marketValueDebt: Decimal) -> Decimal:
        return B.dCall(K.costOfDebt, interest, marketValueDebt)

    @staticmethod
    def afterTaxCostOfDebt(costOfDebt: Decimal, taxRate: Decimal) -> Decimal:
        return B.dCall(K.afterTaxCostOfDebt, costOfDebt, taxRate)

    @staticmethod
    def costOfPreferred(preferredDividend: Decimal, preferredPrice: Decimal) -> Decimal:
        return B.dCall(K.costOfPreferred, preferredDividend, preferredPrice)

    @staticmethod
    def costOfEquityDdm(dividend1: Decimal, price0: Decimal, growth: Decimal) -> Decimal:
        return B.dCall(K.costOfEquityDdm, dividend1, price0, growth)

    @staticmethod
    def costOfEquityCapm(riskFree: Decimal, beta: Decimal, marketReturn: Decimal) -> Decimal:
        return B.dCall(K.capmExpectedReturn, riskFree, beta, marketReturn)

    @staticmethod
    def weightedAverageCostOfCapital(
        weightDebt: Decimal,
        costDebt: Decimal,
        taxRate: Decimal,
        weightPreferred: Decimal,
        costPreferred: Decimal,
        weightEquity: Decimal,
        costEquity: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.wacc,
            weightDebt,
            costDebt,
            taxRate,
            weightPreferred,
            costPreferred,
            weightEquity,
            costEquity,
        )

    @staticmethod
    def unleveredBeta(leveredBeta: Decimal, taxRate: Decimal, debtToEquity: Decimal) -> Decimal:
        return B.dCall(K.unleveredBeta, leveredBeta, taxRate, debtToEquity)

    @staticmethod
    def leveredBeta(unleveredBeta: Decimal, taxRate: Decimal, debtToEquity: Decimal) -> Decimal:
        return B.dCall(K.leveredBeta, unleveredBeta, taxRate, debtToEquity)

    # --- G-07 RESOLUTION: IFRS16 Operating Lease → WACC bridge ---
    @staticmethod
    def leaseAdjustedWacc(
        equityValue: Decimal,
        marketValueDebt: Decimal,
        leaseDebtPv: Decimal,
        costEquity: Decimal,
        costDebt: Decimal,
        taxRate: Decimal,
        costPreferred: Optional[Decimal] = None,
        weightPreferred: Optional[Decimal] = None,
    ) -> WaccLeaseAdjustedResult:
        """
        G-07: WACC with IFRS16 lease liability included in total debt.

        In wacccalc convention: lease PV is added to MV_Debt, then weights are recomputed.
        This increases total debt, which changes debt weight and lease weight.

        Args:
            equityValue:    Market value of equity (shares × price)
            marketValueDebt: Market value of interest-bearing debt
            leaseDebtPv:    IFRS16 PV of lease payments (lease liability)
            costEquity:     Cost of equity (Ke) — pre-computed via CAPM
            costDebt:       Pre-tax cost of debt (Kd)
            taxRate:        Corporate tax rate (decimal)
            costPreferred:  Cost of preferred stock (default 0)
            weightPreferred: Preferred weight (default 0)

        Returns WaccLeaseAdjustedResult with:
            wacc_incl_lease: Lease-adjusted WACC
            total_debt: MV_Debt + leaseDebt
            total_capital: total_debt + equityValue
            equity_weight: equity / total_capital
            debt_weight_incl_lease: total_debt / total_capital
            lease_weight: leaseDebt / total_capital
        """
        kp = Decimal("0") if costPreferred is None else costPreferred
        wp = Decimal("0") if weightPreferred is None else weightPreferred

        weights = K.leaseAdjustedCapitalWeights(
            float(equityValue),
            float(marketValueDebt),
            float(leaseDebtPv),
        )
        wacc = K.leaseAdjustedWacc(
            float(equityValue),
            float(marketValueDebt),
            float(leaseDebtPv),
            float(costEquity),
            float(costDebt),
            float(taxRate),
            float(kp),
            float(wp),
        )
        return WaccLeaseAdjustedResult(
            wacc_incl_lease=B.d(str(wacc)),
            total_debt=B.d(str(weights["totalDebt"])),
            total_capital=B.d(str(weights["totalCapital"])),
            equity_weight=B.d(str(weights["equityWeight"])),
            debt_weight_incl_lease=B.d(str(weights["debtWeightInclLease"])),
            lease_weight=B.d(str(weights["leaseWeight"])),
        )

    @staticmethod
    def leaseAdjustedCapitalWeights(
        equityValue: Decimal,
        marketValueDebt: Decimal,
        leaseDebtPv: Decimal,
    ) -> dict[str, Decimal]:
        """G-07: Returns lease-adjusted capital weights (dict of Decimal)."""
        weights = K.leaseAdjustedCapitalWeights(
            float(equityValue), float(marketValueDebt), float(leaseDebtPv)
        )
        return {k: B.d(str(v)) for k, v in weights.items()}

