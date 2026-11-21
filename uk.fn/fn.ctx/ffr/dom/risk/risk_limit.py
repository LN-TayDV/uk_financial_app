"""ffr.dom.risk.RiskLimit — DG-04 entity.

Knowledge Sources:
  - Chan: Algorithmic Trading (Ch. 8)
    * Ch.8: Risk management, max leverage constraint, Kelly, CPPI, stop loss, risk indicators (VIX, TED spread)
    * Max-DD constraint: "they dictate what the maximum drawdown can be"
    * CPPI cap DD at -D
  - Palomar: Portfolio Optimization (Ch. 6)
    * Ch.6: VaR limits, CVaR limits, drawdown limits, concentration limits
  - Tsay: Analysis of Financial Time Series (Ch. 7)
    * Ch.7: VaR limits, backtesting
  - Basel: Regulatory risk limits (VaR, stress testing)

Business Rules:
  BR-R02: threshold > 0. [Chan Ch.8]
  BR-R04: breach flags state + breach timestamp. [Chan Ch.8, Basel]
  BR-RL-01: Limit types: VAR_LIMIT, CVAR_LIMIT, DRAWDOWN_LIMIT, CONCENTRATION_LIMIT, LEVERAGE_LIMIT, STOP_LOSS. [Chan Ch.8, Palomar Ch.6]
  BR-RL-02: VaR limit breach → immediate position reduction. [Basel, Chan Ch.8]
  BR-RL-03: Drawdown limit (Max-DD) triggers risk reduction (CPPI). [Palomar Ch.6 §6.3.11, Chan Ch.8 §8.2]
  BR-RL-04: Concentration limit (HHI, single position weight). [Palomar Ch.6, standard]
  BR-RL-05: Leverage limit (debt/equity, gross exposure). [Chan Ch.8, Benninga 5th Ch.4]
  BR-RL-06: Stop loss: absolute or trailing. [Chan Ch.8 §8.5]

Evidence References:
  - BR-02-chan-ch08-Risk-001/002/003 (Kelly, Monte Carlo, CPPI, stop loss, Max-DD)
  - BR-02-palomar-DRAWDOWN-001 (Max-DD via HWM)
  - BR-02-palomar-CVAR-001 (CVaR limits)
  - BR-02-wp5-chan-Drawdown-001 (Max-DD constraint)
  - BR-02-elton9-Leverage-001 (leverage ratios)
  - BR-04-backtest-risk-impact-002/003 (DOMAIN_GAP: Kelly, CPPI, backtesting engine)
"""
from __future__ import annotations

from decimal import Decimal
from typing import Optional

from ffr.dom.risk.risk_limit_type import RiskLimitType


class RiskLimit:
    """Risk limit with breach detection and escalation (Chan Ch.8, Palomar Ch.6, Basel)."""

    def __init__(
        self,
        limitId: str,
        portfolioId: str,
        type: RiskLimitType,
        threshold: Decimal | str | int | float,
        # escalation
        warningThreshold: Decimal | str | int | float | None = None,
        escalationAction: str | None = None,
    ) -> None:
        if not limitId or not str(limitId).strip():
            raise ValueError("limitId")
        if not isinstance(type, RiskLimitType):
            raise ValueError("type phải là RiskLimitType")
        self._limitId = str(limitId)
        self._portfolioId = str(portfolioId)
        self._type = type
        self._threshold = Decimal(str(threshold))
        self._warningThreshold = None if warningThreshold is None else Decimal(str(warningThreshold))
        self._escalationAction = escalationAction
        self._breached = False
        self._breachAt: str | None = None
        self._warningTriggered = False
        self.validate()

    @property
    def limitId(self) -> str:
        return self._limitId

    @property
    def portfolioId(self) -> str:
        return self._portfolioId

    @property
    def type(self) -> RiskLimitType:
        return self._type

    @property
    def threshold(self) -> Decimal:
        return self._threshold

    @property
    def warningThreshold(self) -> Decimal | None:
        return self._warningThreshold

    @property
    def escalationAction(self) -> str | None:
        return self._escalationAction

    @property
    def breached(self) -> bool:
        return self._breached

    @property
    def breachAt(self) -> str | None:
        return self._breachAt

    @property
    def warningTriggered(self) -> bool:
        return self._warningTriggered

    def check(self, value: Decimal | str | int | float, asOfDate: str) -> tuple[bool, bool]:
        """BR-R04 + BR-RL-01: mark breach/warning + timestamp when value exceeds threshold.
        
        Returns: (isBreached, isWarning)
        """
        v = Decimal(str(value))
        is_breached = False
        is_warning = False
        
        if v > self._threshold:
            self._breached = True
            self._breachAt = str(asOfDate)
            is_breached = True
        
        if self._warningThreshold is not None and v > self._warningThreshold:
            self._warningTriggered = True
            is_warning = True
        
        return is_breached, is_warning

    def clearBreach(self) -> None:
        """Clear breach status (e.g., after remediation)."""
        self._breached = False
        self._breachAt = None

    def validate(self) -> None:
        if self._threshold <= 0:  # BR-R02
            raise ValueError(f"threshold phải > 0 (BR-R02): {self._threshold}")
        if self._warningThreshold is not None and self._warningThreshold >= self._threshold:
            raise ValueError("warningThreshold phải < threshold")

    def __repr__(self) -> str:
        return f"RiskLimit({self._limitId!r}, {self._type}, thr={self._threshold})"