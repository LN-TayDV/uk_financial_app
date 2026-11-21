"""ffr.dom.valuation.ValuationRun — DG-03 entity within the ValuationModel aggregate.

Knowledge Sources:
  - Benninga: Financial Modeling, 4th & 5th Ed. (Ch. 1-5)
    * Ch.1: NPV, IRR, XNPV, XIRR
    * Ch.2: DCF/FCF valuation, EV, terminal value
    * Ch.3: WACC, CAPM
    * Ch.4-5: Pro forma, valuation from CFS
  - Mayes/Shank: Financial Analysis with Microsoft Excel, 7th Ed. (Ch. 7, 11, 12)
    * Ch.7: TVM, NPV, IRR
    * Ch.11: Capital budgeting
    * Ch.12: Sensitivity, scenario, Monte Carlo, probability of negative NPV
  - Ross et al.: Corporate Finance 13th Ed. (Ch. 4-5, 9)
    * Ch.4: NPV rule
    * Ch.5: IRR rule, multiple IRR
    * Ch.9: NPV vs IRR, PI

Business Rules:
  BR-V01: resultValue only exposed when status = COMPLETED; FAILED must carry error.
  BR-V04: results run on mock data must be flagged (isMock=True).
  BR-VR-01: ValuationRun stores inputs (assumptions snapshot) for auditability.
  BR-VR-02: Stores WACC used, terminal value, enterprise value, equity value.
  BR-VR-03: Sensitivity results stored per discount rate.
  BR-VR-04: Scenario results stored per scenario with probabilities.
  BR-VR-05: IRR calculated and stored (multiple IRR warning if applicable).

Evidence References:
  - BR-02-benninga5-DCF-001 (DCF/FCF)
  - BR-02-benninga5-GordonTV-001 (terminal value)
  - BR-02-benninga5-IRR-001 (IRR)
  - BR-02-benninga5-CAGR-001 (CAGR)
  - BR-02-fnamslx7-Sensitivity-001 (sensitivity)
  - BR-02-fnamslx7-Scenario-001 (scenario)
  - BR-02-fnamslx7-NegNPV-001 (prob negative NPV)
  - BR-02-fnamslx7-MonteCarlo-001 (Monte Carlo)
  - BR-02-wp5-excel-CapexDep-001 (capex/depreciation)
  - BR-02-wp5-ben5-ROIC-001 (ROIC)
  - CFM-B2-001 through CFM-B7-001 (CFM registry)
"""
from __future__ import annotations

from decimal import Decimal
from typing import Optional

from ffr.dom.valuation.run_status import RunStatus


class ValuationRun:
    """Valuation run with full inputs, results, sensitivity, scenario (Benninga, Mayes, Ross)."""

    def __init__(
        self,
        runId: str,
        modelId: str,
        asOfDate: str,
        resultCurrency: str,
        isMock: bool = False,
        # inputs snapshot
        assumptionsSnapshot: dict | None = None,
        waccModelId: str | None = None,
        dcfModelId: str | None = None,
    ) -> None:
        if not runId or not str(runId).strip():
            raise ValueError("runId")
        self._runId = str(runId)
        self._modelId = str(modelId)
        self._asOfDate = str(asOfDate)
        self._resultCurrency = str(resultCurrency)
        self._isMock = bool(isMock)
        self._assumptionsSnapshot = dict(assumptionsSnapshot or {})
        self._waccModelId = waccModelId
        self._dcfModelId = dcfModelId
        self._resultValue: Decimal | None = None
        self._wacc: Decimal | None = None
        self._terminalValue: Decimal | None = None
        self._enterpriseValue: Decimal | None = None
        self._equityValue: Decimal | None = None
        self._irr: Decimal | None = None
        self._sensitivityResults: dict = {}
        self._scenarioResults: dict = {}
        self._error: str | None = None
        self._status = RunStatus.QUEUED

    @property
    def runId(self) -> str:
        return self._runId

    @property
    def modelId(self) -> str:
        return self._modelId

    @property
    def asOfDate(self) -> str:
        return self._asOfDate

    @property
    def resultCurrency(self) -> str:
        return self._resultCurrency

    @property
    def isMock(self) -> bool:
        return self._isMock

    @property
    def assumptionsSnapshot(self) -> dict:
        return dict(self._assumptionsSnapshot)

    @property
    def waccModelId(self) -> str | None:
        return self._waccModelId

    @property
    def dcfModelId(self) -> str | None:
        return self._dcfModelId

    @property
    def status(self) -> RunStatus:
        return self._status

    @property
    def resultValue(self) -> Decimal | None:
        """BR-V01: only a COMPLETED run exposes a result value."""
        return self._resultValue if self._status is RunStatus.COMPLETED else None

    @property
    def wacc(self) -> Decimal | None:
        return self._wacc

    @property
    def terminalValue(self) -> Decimal | None:
        return self._terminalValue

    @property
    def enterpriseValue(self) -> Decimal | None:
        return self._enterpriseValue

    @property
    def equityValue(self) -> Decimal | None:
        return self._equityValue

    @property
    def irr(self) -> Decimal | None:
        return self._irr

    @property
    def sensitivityResults(self) -> dict:
        return dict(self._sensitivityResults)

    @property
    def scenarioResults(self) -> dict:
        return dict(self._scenarioResults)

    @property
    def error(self) -> str | None:
        return self._error

    def start(self) -> None:
        if self._status is not RunStatus.QUEUED:
            raise ValueError("chỉ QUEUED mới start được")
        self._status = RunStatus.RUNNING

    def complete(
        self,
        resultValue: Decimal | str | int | float,
        wacc: Decimal | str | int | float | None = None,
        terminalValue: Decimal | str | int | float | None = None,
        enterpriseValue: Decimal | str | int | float | None = None,
        equityValue: Decimal | str | int | float | None = None,
        irr: Decimal | str | int | float | None = None,
    ) -> None:
        if self._status not in (RunStatus.QUEUED, RunStatus.RUNNING):
            raise ValueError("chỉ QUEUED/RUNNING mới complete được")
        self._resultValue = Decimal(str(resultValue))
        if wacc is not None:
            self._wacc = Decimal(str(wacc))
        if terminalValue is not None:
            self._terminalValue = Decimal(str(terminalValue))
        if enterpriseValue is not None:
            self._enterpriseValue = Decimal(str(enterpriseValue))
        if equityValue is not None:
            self._equityValue = Decimal(str(equityValue))
        if irr is not None:
            self._irr = Decimal(str(irr))
        self._status = RunStatus.COMPLETED

    def fail(self, error: str) -> None:
        if self._status in (RunStatus.COMPLETED, RunStatus.FAILED):
            raise ValueError("không thể fail run đã COMPLETED/FAILED")
        if not error or not str(error).strip():
            raise ValueError("FAILED phải có error (BR-V01)")
        self._error = str(error)
        self._status = RunStatus.FAILED

    def recordSensitivity(self, discountRate: Decimal, value: Decimal) -> None:
        """BR-VR-03: Store sensitivity result for a discount rate."""
        self._sensitivityResults[str(discountRate)] = Decimal(str(value))

    def recordScenario(self, scenarioName: str, value: Decimal, probability: Decimal | None = None) -> None:
        """BR-VR-04: Store scenario result with optional probability."""
        self._scenarioResults[scenarioName] = {
            "value": Decimal(str(value)),
            "probability": Decimal(str(probability)) if probability is not None else None,
        }

    def expectedValue(self) -> Decimal | None:
        """Expected value across scenarios (probability-weighted)."""
        if not self._scenarioResults:
            return None
        total = Decimal(0)
        total_prob = Decimal(0)
        for data in self._scenarioResults.values():
            prob = data.get("probability")
            if prob is not None:
                total += data["value"] * prob
                total_prob += prob
        if total_prob == 0:
            return None
        return total / total_prob

    def probabilityOfNegativeNPV(self, initialInvestment: Decimal) -> Decimal:
        """Probability that NPV < 0 across scenarios (Mayes Ch.12 p.417)."""
        if not self._scenarioResults:
            return Decimal(0)
        prob_neg = Decimal(0)
        total_prob = Decimal(0)
        for data in self._scenarioResults.values():
            prob = data.get("probability")
            if prob is not None:
                npv = data["value"] - initialInvestment
                if npv < 0:
                    prob_neg += prob
                total_prob += prob
        if total_prob == 0:
            return Decimal(0)
        return prob_neg / total_prob

    def __repr__(self) -> str:
        return f"ValuationRun({self._runId!r}, {self._status})"