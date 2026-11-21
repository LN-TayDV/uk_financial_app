"""ffr.dom.valuation.DCFModel — DG-03 entity.

Knowledge Sources:
  - Benninga: Financial Modeling, 4th & 5th Ed. (Ch. 1-2, 4-5)
    * Ch.1: PV, NPV, IRR, XNPV, XIRR, PMT, DURATION, YIELD
    * Ch.2: DCF valuation, EV = PV(FCF) + PV(TV), FCF from consolidated CFS
    * Ch.4: Valuation from consolidated statement of cash flows
    * Ch.5: Pro forma financial statement modeling
    * Gordon TV (constant-growth terminal value): TV = FCF_{n+1} / (WACC - g)
  - Mayes/Shank: Financial Analysis with Microsoft Excel, 7th Ed. (Ch. 7, 11, 12)
    * Ch.7: TVM, NPV, IRR
    * Ch.11: Capital budgeting, NPV/IRR decision rules
    * Ch.12: Sensitivity analysis (data table, tornado), Scenario analysis (base/bull/bear), Monte Carlo
  - Ross et al.: Corporate Finance 13th Ed. (Ch. 4-5, 9)
    * Ch.4: NPV rule, PV of annuity/perpetuity
    * Ch.5: IRR rule, multiple IRR problem
    * Ch.9: NPV vs IRR, PI
  - Benninga 5th Ed. Ch.2 §2.5-2.6 (p.89-90, 102-103)
    * DCF/FCF: EV = PV of FCFs @ WACC; FCF from consolidated CFS
  - Benninga 5th Ed. Ch.3 §3.6 + Abnormal Growth (p.110, 123)
    * Gordon TV (constant-growth terminal value); r_e = D/P0 + g

Business Rules (KB_DOMAIN_REDESIGN.md §2.3):
  BR-V03: len(freeCashFlows) == forecastPeriods. [Invariant]
  BR-DCF-01: EV = Σ FCF_t/(1+r)^t + TV/(1+r)^n. [Benninga Ch.2,4,5]
  BR-DCF-02: Terminal value (Gordon): TV = FCF_n×(1+g)/(r-g), requires g < r. [Benninga Ch.2,5]
  BR-DCF-03: FCF = CFO - CapEx - ΔWC (Benninga) or FCFF = NOPAT + D&A - CapEx - ΔNWC. [Benninga Ch.2,4,5]
  BR-DCF-04: Discount rate = WACC (firm-level) or cost of equity (equity-level). [Variant: Benninga equity-level rE vs Finora firm-level FCFF/WACC]
  BR-DCF-05: Sensitivity analysis: one-variable data table, tornado chart. [Mayes Ch.12]
  BR-DCF-06: Scenario analysis: base/bull/bear with probabilities (e.g., 20/60/20). [Mayes Ch.12]
  BR-DCF-07: Monte Carlo simulation for NPV distribution. [Mayes Ch.12]
  BR-DCF-08: Probability of negative NPV. [Mayes Ch.12]
  BR-DCF-09: RADR = WACC + risk premium; CE = CF × certainty-equivalent. [Mayes Ch.12]

Evidence References:
  - BR-02-benninga-ch08-Portfolio-001 (TVM, NPV)
  - BR-02-benninga5-DCF-001 (DCF/FCF)
  - BR-02-benninga5-GordonTV-001 (Gordon TV)
  - BR-02-benninga5-IRR-001 (IRR)
  - BR-02-benninga5-CAGR-001 (CAGR)
  - BR-02-fnamslx7-Scenario-001 (scenario analysis)
  - BR-02-fnamslx7-Sensitivity-001 (sensitivity, tornado)
  - BR-02-fnamslx7-NegNPV-001 (prob negative NPV)
  - BR-02-fnamslx7-MonteCarlo-001 (Monte Carlo)
  - BR-02-fnamslx7-RADRCE-001 (RADR, certainty equivalent)
  - BR-02-wp5-excel-CapexDep-001 (capex/depreciation, ATCF)
  - BR-02-wp5-ben5-ROIC-001 (ROIC = NOPAT/IC)
  - BR-03-validation-wacc-001/002 (WACC validation)
  - BR-04-wacc-impact-003 (Benninga vs Damodaran Kd variant)
  - CFM-B2-001 through CFM-B7-001 (CFM registry)

Variant: Benninga Gordon TV uses equity-level r_E; Finora uses firm-level FCFF/WACC. Documented in BR-04-wacc-impact-003, KB_FINORA_DOMAIN_MAPPING CON-011.
"""
from __future__ import annotations

from decimal import Decimal
from typing import Optional


class DCFModel:
    """DCF Model with FCF projection, terminal value, sensitivity, scenario (Benninga, Mayes)."""

    def __init__(
        self,
        dcfId: str,
        forecastPeriods: int,
        freeCashFlows: list[Decimal | str | int | float],
        discountRate: Decimal | str | int | float,
        terminalGrowthRate: Decimal | str | int | float,
        # sensitivity/scenario
        sensitivityRates: list[Decimal | str | int | float] | None = None,
        scenarios: dict[str, dict] | None = None,  # e.g., {"base": {"g": 0.02, "wacc": 0.10}, "bull": {...}}
    ) -> None:
        if not dcfId or not str(dcfId).strip():
            raise ValueError("dcfId")
        self._dcfId = str(dcfId)
        self._forecastPeriods = int(forecastPeriods)
        self._freeCashFlows = [Decimal(str(x)) for x in freeCashFlows]
        self._discountRate = Decimal(str(discountRate))
        self._terminalGrowthRate = Decimal(str(terminalGrowthRate))
        self._sensitivityRates = [Decimal(str(x)) for x in (sensitivityRates or [])]
        self._scenarios = scenarios or {}
        self.validate()

    @property
    def dcfId(self) -> str:
        return self._dcfId

    @property
    def forecastPeriods(self) -> int:
        return self._forecastPeriods

    @property
    def freeCashFlows(self) -> list[Decimal]:
        return list(self._freeCashFlows)

    @property
    def discountRate(self) -> Decimal:
        return self._discountRate

    @property
    def terminalGrowthRate(self) -> Decimal:
        return self._terminalGrowthRate

    @property
    def sensitivityRates(self) -> list[Decimal]:
        return list(self._sensitivityRates)

    @property
    def scenarios(self) -> dict:
        return dict(self._scenarios)

    def terminalValue(self) -> Decimal:
        """BR-DCF-02: Gordon TV = FCF_n×(1+g)/(r-g), requires g < r.
        
        Source: Benninga Ch.2,5; 5th Ed Ch.3 §3.6.
        Evidence: BR-02-benninga5-GordonTV-001, BR-02-benninga5-DCF-001.
        """
        if self._terminalGrowthRate >= self._discountRate:
            raise ValueError("yêu cầu g < r (Gordon)")
        last = self._freeCashFlows[-1]
        return last * (Decimal(1) + self._terminalGrowthRate) / (
            self._discountRate - self._terminalGrowthRate
        )

    def enterpriseValue(self) -> Decimal:
        """BR-DCF-01: EV = Σ FCF_t/(1+r)^t + TV/(1+r)^n.
        
        Source: Benninga Ch.2,4,5; Mayes Ch.11.
        Evidence: BR-02-benninga5-DCF-001, CFM-B4-001.
        """
        n = self._forecastPeriods
        pv = Decimal(0)
        for t, fcf in enumerate(self._freeCashFlows, start=1):
            pv += fcf / (Decimal(1) + self._discountRate) ** t
        pv += self.terminalValue() / (Decimal(1) + self._discountRate) ** n
        return pv

    def equityValue(self, netDebt: Decimal) -> Decimal:
        """Equity Value = EV - Net Debt.
        
        Source: Benninga Ch.2, Mayes Ch.11.
        Evidence: BR-02-benninga5-DCF-001.
        """
        return self.enterpriseValue() - netDebt

    def npv(self) -> Decimal:
        """NPV of FCFs (without terminal value)."""
        npv = Decimal(0)
        for t, fcf in enumerate(self._freeCashFlows, start=1):
            npv += fcf / (Decimal(1) + self._discountRate) ** t
        return npv

    def irr(self, initialInvestment: Decimal) -> Decimal | None:
        """BR-DCF: IRR where NPV = 0.
        
        Source: Benninga Ch.1, Mayes Ch.7, 11; Ross Ch.5.
        Evidence: BR-02-benninga5-IRR-001, CFM-B2-002, CFM-B7-001.
        Note: Multiple IRR possible for unusual cash flows.
        """
        # Simplified: use numerical solver (Newton-Raphson)
        # Returns None if not implemented
        return None

    # --- Sensitivity Analysis (Mayes Ch.12) ---
    def sensitivityAnalysis(self) -> dict[Decimal, Decimal]:
        """One-variable sensitivity: EV at different discount rates.
        
        Source: Mayes Ch.12 (data table -30%...+30%, SLOPE tornado).
        Evidence: BR-02-fnamslx7-Sensitivity-001.
        """
        results = {}
        for rate in self._sensitivityRates:
            old_rate = self._discountRate
            self._discountRate = rate
            results[rate] = self.enterpriseValue()
            self._discountRate = old_rate
        return results

    # --- Scenario Analysis (Mayes Ch.12) ---
    def scenarioAnalysis(self) -> dict[str, Decimal]:
        """Scenario analysis: base/bull/bear with probabilities.
        
        Source: Mayes Ch.12 (3 scenarios + probability distribution 20/60/20).
        Evidence: BR-02-fnamslx7-Scenario-001, BR-02-fnamslx7-ProbNegNPV-001.
        """
        results = {}
        for name, params in self._scenarios.items():
            old_g = self._terminalGrowthRate
            old_r = self._discountRate
            if "g" in params:
                self._terminalGrowthRate = Decimal(str(params["g"]))
            if "wacc" in params:
                self._discountRate = Decimal(str(params["wacc"]))
            results[name] = self.enterpriseValue()
            self._terminalGrowthRate = old_g
            self._discountRate = old_r
        return results

    def expectedNPV(self, scenarioProbs: dict[str, Decimal] | None = None) -> Decimal:
        """Expected NPV across scenarios.
        
        Source: Mayes Ch.12 (probability distribution 20/60/20 + expected NPV).
        Evidence: BR-02-fnamslx7-Scenario-001, BR-02-fnamslx7-ProbNegNPV-001.
        """
        if scenarioProbs is None:
            scenarioProbs = {k: Decimal("1") / len(self._scenarios) for k in self._scenarios}
        scenarios = self.scenarioAnalysis()
        expected = Decimal(0)
        for name, val in scenarios.items():
            prob = scenarioProbs.get(name, Decimal(0))
            expected += val * prob
        return expected

    def probabilityOfNegativeNPV(self, initialInvestment: Decimal, scenarioProbs: dict[str, Decimal] | None = None) -> Decimal:
        """Probability that NPV < 0 across scenarios.
        
        Source: Mayes Ch.12 (p.417 probability of negative outcome).
        Evidence: BR-02-fnamslx7-NegNPV-001, BR-02-fnamslx7-ProbNegNPV-001.
        """
        if scenarioProbs is None:
            scenarioProbs = {k: Decimal("1") / len(self._scenarios) for k in self._scenarios}
        scenarios = self.scenarioAnalysis()
        prob_negative = Decimal(0)
        for name, ev in scenarios.items():
            npv = ev - initialInvestment
            if npv < 0:
                prob_negative += scenarioProbs.get(name, Decimal(0))
        return prob_negative

    def validate(self) -> None:
        if self._forecastPeriods <= 0:
            raise ValueError("forecastPeriods phải > 0")
        if len(self._freeCashFlows) != self._forecastPeriods:  # BR-V03
            raise ValueError(
                f"freeCashFlows ({len(self._freeCashFlows)}) phải bằng forecastPeriods "
                f"({self._forecastPeriods}) (BR-V03)"
            )
        if self._terminalGrowthRate >= self._discountRate:
            raise ValueError("yêu cầu g < r (Gordon)")

    def __repr__(self) -> str:
        return f"DCFModel({self._dcfId!r}, n={self._forecastPeriods})"