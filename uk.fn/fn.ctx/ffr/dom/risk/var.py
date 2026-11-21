"""ffr.dom.risk.VaR — DG-04 entity within the RiskMeasure aggregate.

Knowledge Sources:
  - Tsay: Analysis of Financial Time Series (Ch. 7)
    * Ch.7.4: Empirical quantile VaR (nonparametric, lower-tail order statistic r(np))
    * Parametric VaR (normal, t-distribution)
    * GARCH VaR (time-varying volatility)
    * Monte Carlo VaR
    * Backtesting VaR (Kupiec, Christoffersen tests)
  - Palomar: Portfolio Optimization (Ch. 6)
    * Ch.6: VaR, CVaR/ES, subadditivity
    * VaR not subadditive; CVaR is subadditive
  - Chan: Algorithmic Trading (Ch. 8)
    * Ch.8: Monte Carlo g(f), maximum drawdown constraint
  - Elton: MPT 9th Ed. (Ch. 11)
    * Ch.11: VaR, utility, risk measures

Business Rules:
  BR-VAR-01: VaR confidence level ∈ {0.90, 0.95, 0.99}. [Tsay Ch.7]
  BR-VAR-02: VaR methods: HISTORICAL (empirical), PARAMETRIC (normal/GARCH), MONTE_CARLO. [Tsay Ch.7, Palomar Ch.6]
  BR-VAR-03: VaR is a loss quantile (non-negative). [Tsay Ch.7]
  BR-VAR-04: Time horizon scaling: VaR_h = VaR_1 × √h (square-root-of-time rule). [Standard, Jorion]
  BR-VAR-05: Backtesting required (Kupiec POF, Christoffersen independence). [Tsay Ch.7, Basel]
  BR-VAR-06: CVaR/ES = expected loss in tail, subadditive. [Palomar Ch.6 §6.3.10]
  BR-VAR-07: Parametric VaR uses z_α: 90%→1.282, 95%→1.645, 99%→2.326. [Tsay Ch.7]

Evidence References:
  - BR-02-tsay-empVaR-001 (empirical quantile VaR)
  - BR-02-tsay-GARCH-001 (GARCH volatility for parametric VaR)
  - BR-02-palomar-CVAR-001 (CVaR subadditive)
  - BR-02-palomar-DRAWDOWN-001 (Max-DD context)
  - BR-02-chan-ch08-Risk-002 (Monte Carlo g(f), Max-DD constraint)
  - BR-03-backtest-risk-003 (validation: VaR, drawdown, downside deviation)
  - BR-04-backtest-risk-impact-002/003 (DOMAIN_GAP: Kelly, CPPI, backtesting engine)
"""
from __future__ import annotations

from decimal import Decimal
from enum import Enum

from ffr.dom.risk.var_method import VaRMethod
from ffr.dom.risk.confidence_level import ConfidenceLevel


class VaR:
    """Value-at-Risk figure for a RiskMeasure (DG-04).

    Methods (Tsay Ch.7):
      - HISTORICAL: empirical quantile (nonparametric)
      - PARAMETRIC: normal/GARCH-based
      - MONTE_CARLO: simulation-based
    """

    def __init__(
        self,
        varId: str,
        measureId: str,
        varValue: Decimal | str | int | float,
        timeHorizon: str,
        method: VaRMethod,
        confidenceLevel: ConfidenceLevel | None = None,
        varPct: Decimal | str | int | float | None = None,
        backtestResult: str | None = None,
    ) -> None:
        if not varId or not str(varId).strip():
            raise ValueError("varId")
        if not isinstance(method, VaRMethod):
            raise ValueError("method phải là VaRMethod")
        if confidenceLevel is not None and not isinstance(confidenceLevel, ConfidenceLevel):
            raise ValueError("confidenceLevel phải là ConfidenceLevel")
        self._varId = str(varId)
        self._measureId = str(measureId)
        self._varValue = Decimal(str(varValue))
        self._timeHorizon = str(timeHorizon)
        self._method = method
        self._confidenceLevel = confidenceLevel
        self._varPct = None if varPct is None else Decimal(str(varPct))
        self._backtestResult = backtestResult
        self.validate()

    @property
    def varId(self) -> str:
        return self._varId

    @property
    def measureId(self) -> str:
        return self._measureId

    @property
    def varValue(self) -> Decimal:
        return self._varValue

    @property
    def timeHorizon(self) -> str:
        return self._timeHorizon

    @property
    def method(self) -> VaRMethod:
        return self._method

    @property
    def confidenceLevel(self) -> ConfidenceLevel | None:
        return self._confidenceLevel

    @property
    def varPct(self) -> Decimal | None:
        return self._varPct

    @property
    def backtestResult(self) -> str | None:
        return self._backtestResult

    # --- calculations ---
    def scaleToHorizon(self, targetHorizonDays: int, currentHorizonDays: int = 1) -> Decimal:
        """BR-VAR-04: Square-root-of-time scaling VaR_h = VaR_1 × √h.
        
        Source: Jorion (VaR scaling), standard risk management.
        """
        if currentHorizonDays <= 0:
            raise ValueError("currentHorizonDays > 0")
        from fml.dom.formula.finance_math import FinanceMath
        scale = FinanceMath.sqrt(Decimal(targetHorizonDays) / Decimal(currentHorizonDays))
        return self._varValue * scale

    def toCVaR(self, tailReturns: list[Decimal]) -> Decimal:
        """Estimate CVaR from VaR and tail returns.
        
        Source: Palomar Ch.6 §6.3.10 (CVaR = expected loss beyond VaR).
        Evidence: BR-02-palomar-CVAR-001.
        """
        if not tailReturns:
            return self._varValue
        tail_losses = [-r for r in tailReturns if -r > self._varValue]
        if not tail_losses:
            return self._varValue
        return sum(tail_losses) / len(tail_losses)

    def validate(self) -> None:
        if self._varValue < 0:
            raise ValueError(f"varValue (loss quantile) không âm: {self._varValue}")
        if self._confidenceLevel is not None:
            cl = self._confidenceLevel.value()
            if cl not in (Decimal("0.90"), Decimal("0.95"), Decimal("0.99")):
                raise ValueError(f"confidenceLevel phải ∈ {{0.90, 0.95, 0.99}}: {cl}")

    def __repr__(self) -> str:
        return f"VaR({self._varId!r}, {self._varValue}, {self._method})"