"""ffr.dom.valuation.WACCModel — DG-03 entity.

Knowledge Sources:
  - Benninga: Financial Modeling, 4th & 5th Ed. (Ch. 3)
    * Ch.3: WACC calculation, cost of debt (Method 1: reported avg cost, Method 2: rating-adjusted yield)
    * Method 1: rD = Net Interest / Average Net Debt (U.S. Steel, Merck examples)
    * Method 2: rD = (Debt × iDebt - Cash × iCash) / (Debt - Cash) + yield curve regression
    * CAPM: r_E = r_f + β × (E(r_M) - r_f)
    * WACC = (E/V) × r_E + (D/V) × r_D × (1 - T_C)
    * Benninga Note (p.77): "cost of capital estimation is not a science, it is an art... always do sensitivity analysis"
  - Mayes/Shank: Financial Analysis with Microsoft Excel, 7th Ed. (Ch. 10)
    * Cost of capital, WACC calculation
  - Elton, Gruber, Brown, Goetzmann: MPT 9th Ed. (Ch. 16)
    * CAPM, SML, beta estimation
  - Ross, Westerfield, Jaffe, Jordan: Corporate Finance 13th Ed. (Ch. 14, 18-19)
    * Cost of capital, capital structure, D/E, interest coverage
  - Damodaran: (referenced in Finora)
    * Kd = Rf + Spread (Finora variant, different from Benninga Method 1/2)
    * Beta estimation, equity risk premium

Business Rules (KB_DOMAIN_REDESIGN.md §2.3):
  BR-V02: WACC model must have costOfEquity + costOfDebt + taxRate. [Invariant]
  BR-WACC-01: WACC = (E/V)×r_E + (D/V)×r_D×(1-T_C). [Benninga Ch.3, Mayes Ch.10]
  BR-WACC-02: r_E = r_f + β×(E(r_M) - r_f) (CAPM). [Benninga Ch.3, Elton Ch.16]
  BR-WACC-03: r_D calculation: Method 1 (reported) or Method 2 (rating-adjusted). [Benninga Ch.3 §3.5]
  BR-WACC-04: Finora variant: Kd = Rf + Spread (Damodaran). [BR-04-wacc-impact-003]
  BR-WACC-05: Weights based on market values (E, D). [Benninga 5th Ch.3 p.109]
  BR-WACC-06: Sensitivity analysis required (Benninga p.77 note 2). [Benninga Ch.3]

Evidence References:
  - BR-02-benninga-ch03-WACC-001/002 (WACC, cost of debt methods)
  - BR-02-benninga5-WACC-001 (5th Ed: market value weights)
  - BR-02-benninga5-CAPM-001 (5th Ed: CAPM cost of equity)
  - BR-03-wacc-001/002 (validation)
  - BR-04-wacc-impact-001/002/003 (impact, Benninga vs Damodaran Kd variant)
  - CFM-B2-003 (WACC), CFM-B2-004 (Capital Structure)

Variant: Benninga Method 1/2 vs Finora Damodaran Kd = Rf + Spread. Not a conflict, documented variant.
"""
from __future__ import annotations

from decimal import Decimal
from typing import Optional


class WACCModel:
    """WACC Model with multiple calculation methods (Benninga Ch.3, Damodaran variant)."""

    def __init__(
        self,
        waccId: str,
        costOfEquity: Decimal | str | int | float,
        costOfDebt: Decimal | str | int | float,
        taxRate: Decimal | str | int | float,
        equityWeight: Decimal | str | int | float | None = None,
        debtWeight: Decimal | str | int | float | None = None,
        # Benninga Method 1 inputs
        netInterestPaid: Decimal | str | int | float | None = None,
        avgNetDebt: Decimal | str | int | float | None = None,
        # Benninga Method 2 inputs
        totalDebt: Decimal | str | int | float | None = None,
        totalCash: Decimal | str | int | float | None = None,
        interestRateOnDebt: Decimal | str | int | float | None = None,
        interestRateOnCash: Decimal | str | int | float | None = None,
        # Damodaran variant inputs
        riskFreeRate: Decimal | str | int | float | None = None,
        creditSpread: Decimal | str | int | float | None = None,
        beta: Decimal | str | int | float | None = None,
        marketRiskPremium: Decimal | str | int | float | None = None,
        # method selector
        costOfDebtMethod: str = "DAMODARAN",  # "METHOD_1", "METHOD_2", "DAMODARAN"
    ) -> None:
        if not waccId or not str(waccId).strip():
            raise ValueError("waccId")
        self._waccId = str(waccId)
        self._costOfEquity = Decimal(str(costOfEquity))
        self._costOfDebt = Decimal(str(costOfDebt))
        self._taxRate = Decimal(str(taxRate))
        self._equityWeight = None if equityWeight is None else Decimal(str(equityWeight))
        self._debtWeight = None if debtWeight is None else Decimal(str(debtWeight))
        # Method 1
        self._netInterestPaid = None if netInterestPaid is None else Decimal(str(netInterestPaid))
        self._avgNetDebt = None if avgNetDebt is None else Decimal(str(avgNetDebt))
        # Method 2
        self._totalDebt = None if totalDebt is None else Decimal(str(totalDebt))
        self._totalCash = None if totalCash is None else Decimal(str(totalCash))
        self._interestRateOnDebt = None if interestRateOnDebt is None else Decimal(str(interestRateOnDebt))
        self._interestRateOnCash = None if interestRateOnCash is None else Decimal(str(interestRateOnCash))
        # Damodaran
        self._riskFreeRate = None if riskFreeRate is None else Decimal(str(riskFreeRate))
        self._creditSpread = None if creditSpread is None else Decimal(str(creditSpread))
        self._beta = None if beta is None else Decimal(str(beta))
        self._marketRiskPremium = None if marketRiskPremium is None else Decimal(str(marketRiskPremium))
        self._costOfDebtMethod = costOfDebtMethod
        self.validate()

    @property
    def waccId(self) -> str:
        return self._waccId

    @property
    def costOfEquity(self) -> Decimal:
        return self._costOfEquity

    @property
    def costOfDebt(self) -> Decimal:
        return self._costOfDebt

    @property
    def taxRate(self) -> Decimal:
        return self._taxRate

    @property
    def equityWeight(self) -> Decimal | None:
        return self._equityWeight

    @property
    def debtWeight(self) -> Decimal | None:
        return self._debtWeight

    @property
    def costOfDebtMethod(self) -> str:
        return self._costOfDebtMethod

    # --- calculation methods ---
    def calculateCostOfDebtMethod1(self) -> Decimal:
        """Benninga Method 1: rD = Net Interest / Average Net Debt.
        
        Source: Benninga Ch.3 §3.5 (p.77-78), U.S. Steel / Merck examples.
        Evidence: BR-02-benninga-ch03-WACC-001.
        """
        if self._netInterestPaid is None or self._avgNetDebt is None or self._avgNetDebt == 0:
            raise ValueError("cần netInterestPaid và avgNetDebt cho Method 1")
        return self._netInterestPaid / self._avgNetDebt

    def calculateCostOfDebtMethod2(self) -> Decimal:
        """Benninga Method 2: rD = (Debt × iDebt - Cash × iCash) / (Debt - Cash).
        
        Source: Benninga Ch.3 §3.5 (p.79), rating-adjusted yield.
        Evidence: BR-02-benninga-ch03-WACC-002.
        """
        if self._totalDebt is None or self._totalCash is None:
            raise ValueError("cần totalDebt và totalCash cho Method 2")
        if self._interestRateOnDebt is None or self._interestRateOnCash is None:
            raise ValueError("cần interestRateOnDebt và interestRateOnCash cho Method 2")
        if self._totalDebt <= self._totalCash:
            raise ValueError("Debt phải > Cash cho Method 2")
        numerator = self._totalDebt * self._interestRateOnDebt - self._totalCash * self._interestRateOnCash
        denominator = self._totalDebt - self._totalCash
        return numerator / denominator

    def calculateCostOfDebtDamodaran(self) -> Decimal:
        """Finora Damodaran variant: Kd = Rf + Spread.
        
        Source: Damodaran (Finora variant), BR-04-wacc-impact-003.
        Evidence: BR-04-wacc-impact-003 (Benninga vs Damodaran variant).
        """
        if self._riskFreeRate is None or self._creditSpread is None:
            raise ValueError("cần riskFreeRate và creditSpread cho Damodaran Kd")
        return self._riskFreeRate + self._creditSpread

    def calculateCostOfEquityCAPM(self) -> Decimal:
        """CAPM: r_E = r_f + β × (E(r_M) - r_f).
        
        Source: Benninga Ch.3, Elton Ch.16, Ross Ch.14.
        Evidence: BR-02-benninga5-CAPM-001, BR-02-benninga-ch03-WACC-002, CFM-B2-003.
        """
        if self._riskFreeRate is None or self._beta is None or self._marketRiskPremium is None:
            raise ValueError("cần riskFreeRate, beta, marketRiskPremium cho CAPM")
        return self._riskFreeRate + self._beta * self._marketRiskPremium

    def calculateWACC(self) -> Decimal:
        """BR-WACC-01: WACC = (E/V)×r_E + (D/V)×r_D×(1-T_C).
        
        Source: Benninga Ch.3, Mayes Ch.10, Ross Ch.14.
        Evidence: BR-02-benninga-ch03-WACC-001/002, BR-03-wacc-001/002.
        """
        if self._equityWeight is None or self._debtWeight is None:
            raise ValueError("cần equityWeight + debtWeight để tính WACC")
        # Use appropriate cost of debt based on method
        if self._costOfDebtMethod == "METHOD_1":
            cost_of_debt = self.calculateCostOfDebtMethod1()
        elif self._costOfDebtMethod == "METHOD_2":
            cost_of_debt = self.calculateCostOfDebtMethod2()
        else:  # DAMODARAN
            cost_of_debt = self.calculateCostOfDebtDamodaran()
        
        return (
            self._equityWeight * self._costOfEquity
            + self._debtWeight * cost_of_debt * (Decimal(1) - self._taxRate)
        )

    def validate(self) -> None:
        if self._equityWeight is not None and self._debtWeight is not None:
            total = self._equityWeight + self._debtWeight
            if abs(total - Decimal(1)) > Decimal("0.000001"):
                raise ValueError(f"equityWeight + debtWeight phải = 1: {total}")
        if self._taxRate < 0 or self._taxRate > 1:
            raise ValueError("taxRate phải trong [0, 1]")

    def __repr__(self) -> str:
        return f"WACCModel({self._waccId!r}, method={self._costOfDebtMethod})"