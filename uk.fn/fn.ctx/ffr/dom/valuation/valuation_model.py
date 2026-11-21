"""ffr.dom.valuation.ValuationModel — DG-03 aggregate root (Core).

Knowledge Sources:
  - Benninga: Financial Modeling, 4th & 5th Ed. (Ch. 1-5, 8-10)
    * Ch.1: PV/FV, NPV, IRR, XNPV, XIRR, PMT, time value of money
    * Ch.2: DCF/FCF valuation, pro forma, Gordon growth model (Ch.5)
    * Ch.3: WACC, CAPM, cost of debt (Method 1: reported, Method 2: rating-adjusted)
    * Ch.4: Valuation from consolidated CFS
    * Ch.5: Pro forma financial statement modeling
    * Ch.8-10: Portfolio models, efficient frontier, variance-covariance (for beta in CAPM)
  - Mayes/Shank: Financial Analysis with Microsoft Excel, 7th Ed. (Ch. 1-4, 7, 12)
    * Ch.1-4: Financial statements, ratios, DuPont, forecasting
    * Ch.7: TVM, NPV, IRR
    * Ch.12: Sensitivity, scenario, Monte Carlo
  - Elton, Gruber, Brown, Goetzmann: MPT 9th Ed. (Ch. 16, 18-24)
    * Ch.16: CAPM, SML
    * Ch.18-24: Valuation process, bonds, options, futures
  - Ross, Westerfield, Jaffe, Jordan: Corporate Finance 13th Ed. (Ch. 4-5, 18-19)
    * Ch.4-5: NPV rule, IRR rule, TVM
    * Ch.18-19: Capital structure, D/E, interest coverage

Business Rules (KB_DOMAIN_REDESIGN.md §2.3):
  BR-V01: ValuationRun only shows result when status = COMPLETED; FAILED must have error. [Invariant]
  BR-V02: WACC model must have costOfEquity + costOfDebt + taxRate. [Invariant]
  BR-V03: DCFModel.freeCashFlows must have same periods as forecastPeriods. [Invariant]
  BR-V04: Valuation result flagged isMock if run on mock data. [User requirement]
  BR-V05: NPV = Σ CF_t / (1+r)^t. [Benninga Ch.1, Mayes Ch.7]
  BR-V06: IRR: NPV = 0 (multiple IRR possible for unusual cash flows). [Benninga Ch.1]
  BR-V07: WACC = (E/V)×r_E + (D/V)×r_D×(1-T_C). [Benninga Ch.3, Mayes Ch.10]
  BR-V08: r_E = r_f + β×(E(r_M) - r_f) (CAPM). [Benninga Ch.3, Elton Ch.16]
  BR-V09: Terminal value: Gordon TV = FCF_{n+1} / (WACC - g) where g < WACC. [Benninga Ch.2,5; variant firm-level FCFF/WACC]
  BR-V10: FCF = CFO - CapEx - ΔWC. [Benninga Ch.2,4,5; Mayes]
  BR-V11: Sensitivity analysis: one-variable data table, tornado chart. [Mayes Ch.12]
  BR-V12: Scenario analysis: base/bull/bear with probabilities. [Mayes Ch.12]

Evidence References:
  - BR-02-benninga-ch03-WACC-001/002 (WACC, cost of debt methods)
  - BR-02-benninga5-WACC-001, BR-02-benninga5-CAPM-001 (5th Ed WACC/CAPM)
  - BR-02-benninga5-DCF-001 (DCF/FCF)
  - BR-02-benninga5-GordonTV-001 (Gordon terminal value)
  - BR-02-benninga5-IRR-001 (IRR)
  - BR-02-benninga5-CAGR-001 (CAGR)
  - BR-02-fnamslx7-DuPont-001 (DuPont 3-factor + extended)
  - BR-02-fnamslx7-Scenario-001, BR-02-fnamslx7-Sensitivity-001 (scenario/sensitivity)
  - BR-02-fnamslx7-NegNPV-001 (probability of negative NPV)
  - BR-02-fnamslx7-MonteCarlo-001 (Monte Carlo simulation)
  - BR-02-wp5-excel-EVA-001 (EVA/NOPAT)
  - BR-02-wp5-excel-WorkingCap-001 (NOWC)
  - BR-02-wp5-ben5-ROIC-001 (ROIC = NOPAT/IC)
  - BR-02-wp5-elton9-Leverage-001 (leverage ratios)
  - BR-03-wacc-001/002 (validation)
  - BR-04-wacc-impact-001/002/003 (impact, Benninga vs Damodaran Kd variant)
  - CFM-B2-001 through CFM-B7-001 (CFM registry)

Variant Note: Finora uses Damodaran Kd = Rf + Spread (not Benninga Method 1/2). Recorded in BR-04-wacc-impact-003.
"""
from __future__ import annotations

from decimal import Decimal
from typing import Optional

from ffr.dom.valuation.model_status import ModelStatus
from ffr.dom.valuation.valuation_method import ValuationMethod
from ffr.dom.valuation.valuation_run import ValuationRun
from ffr.dom.valuation.wacc_model import WACCModel
from ffr.dom.valuation.dcf_model import DCFModel
from nts.arc.layer.dom import AggregateRoot


class ValuationModel(AggregateRoot[str]):
    def __init__(
        self,
        modelId: str,
        name: str,
        method: ValuationMethod,
        currency: str,
        assumptions: dict | None = None,
        createdBy: str | None = None,
    ) -> None:
        AggregateRoot.__init__(self)
        if not modelId or not str(modelId).strip():
            raise ValueError("modelId")
        if not isinstance(method, ValuationMethod):
            raise ValueError("method phải là ValuationMethod")
        if not currency or not str(currency).strip():
            raise ValueError("currency")
        self.id = str(modelId)
        self._name = str(name)
        self._method = method
        self._currency = str(currency)
        self._assumptions = dict(assumptions or {})
        self._createdBy = createdBy
        self._status = ModelStatus.DRAFT
        self._runs: dict[str, ValuationRun] = {}

    @property
    def modelId(self) -> str:
        return self.id

    @property
    def name(self) -> str:
        return self._name

    @property
    def method(self) -> ValuationMethod:
        return self._method

    @property
    def currency(self) -> str:
        return self._currency

    @property
    def assumptions(self) -> dict:
        return dict(self._assumptions)

    @property
    def createdBy(self) -> str | None:
        return self._createdBy

    @property
    def status(self) -> ModelStatus:
        return self._status

    def runs(self) -> dict[str, ValuationRun]:
        return dict(self._runs)

    def addRun(self, run: ValuationRun) -> None:
        if run.modelId != self.id:
            raise ValueError("run.modelId không khớp")
        if run.runId in self._runs:
            raise ValueError(f"run đã tồn tại: {run.runId}")
        self._runs[run.runId] = run

    def publish(self) -> None:
        if self._status is not ModelStatus.DRAFT:
            raise ValueError("chỉ DRAFT mới publish được")
        self._status = ModelStatus.PUBLISHED

    def archive(self) -> None:
        if self._status is not ModelStatus.PUBLISHED:
            raise ValueError("chỉ PUBLISHED mới archive được")
        self._status = ModelStatus.ARCHIVED

    def __repr__(self) -> str:
        return f"ValuationModel({self.id!r}, {self._method}, {self._status})"

    # --- valuation calculations (from Benninga/Mayes/Elton) -----------------
    def calculateNPV(self, cashFlows: list[Decimal], discountRate: Decimal) -> Decimal:
        """BR-V05: NPV = Σ CF_t / (1+r)^t.
        
        Source: Benninga Ch.1, Mayes Ch.7, Ross Ch.4-5.
        Evidence: BR-02-benninga-ch08-Portfolio-001 (TVM), BR-02-benninga5-DCF-001, CFM-B2-002.
        """
        npv = Decimal(0)
        for t, cf in enumerate(cashFlows, 1):
            npv += cf / ((Decimal(1) + discountRate) ** t)
        return npv

    def calculatePV(self, futureValue: Decimal, discountRate: Decimal, periods: int) -> Decimal:
        """Present Value: PV = FV / (1+r)^n.
        
        Source: Benninga Ch.1, Mayes Ch.7 (TVM).
        Evidence: CFM-B2-001.
        """
        if discountRate <= -1:
            raise ValueError("discountRate must be > -1")
        return futureValue / ((Decimal(1) + discountRate) ** periods)

    def calculateFV(self, presentValue: Decimal, discountRate: Decimal, periods: int) -> Decimal:
        """Future Value: FV = PV × (1+r)^n.
        
        Source: Benninga Ch.1, Mayes Ch.7 (TVM).
        Evidence: CFM-B2-001.
        """
        return presentValue * ((Decimal(1) + discountRate) ** periods)

    def calculateCAGR(self, beginValue: Decimal, endValue: Decimal, periods: int) -> Decimal:
        """BR-V12: CAGR = (end/begin)^(1/n) - 1.
        
        Source: Benninga 5th Ch.5 (p.186), Mayes.
        Evidence: BR-02-benninga5-CAGR-001, CFM-B3-002.
        """
        if beginValue <= 0 or periods <= 0:
            return Decimal(0)
        ratio = endValue / beginValue
        from fml.dom.formula.finance_math import FinanceMath
        return FinanceMath.pow(ratio, Decimal(1) / periods) - Decimal(1)

    def updateAssumption(self, key: str, value: str) -> None:
        """Update a valuation assumption."""
        if self._status is not ModelStatus.DRAFT:
            raise ValueError("chỉ DRAFT mới cập nhật assumptions")
        self._assumptions[key] = value

    def getAssumption(self, key: str) -> Optional[str]:
        return self._assumptions.get(key)