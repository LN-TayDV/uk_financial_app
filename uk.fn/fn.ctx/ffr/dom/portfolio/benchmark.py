"""ffr.dom.portfolio.Benchmark — DG-01 entity.

Knowledge Sources:
  - Elton, Gruber, Brown, Goetzmann: MPT 9th Ed. (Ch. 13, 16, 26)
    * Ch.13: International diversification, benchmark selection
    * Ch.16: CAPM, market portfolio as benchmark
    * Ch.26: Performance evaluation vs benchmark (active return, tracking error, IR)
  - Benninga: Financial Modeling, 4th Ed. (Ch. 9, 11)
    * Ch.9: Market portfolio M on CML as benchmark
    * Ch.11: Black-Litterman uses market equilibrium as benchmark
  - Chan: Algorithmic Trading (Ch. 1, 8)
    * Ch.1: Benchmark comparison for backtesting
    * Ch.8: Risk management relative to benchmark
  - Grinold & Kahn: Active Portfolio Management (Ch. 5-6)
    * Ch.5: Active return = portfolio - benchmark, Information Ratio
    * Ch.6: Fundamental Law applied to active management

Business Rules:
  BR-BM-01: Benchmark must be investable and representative of the portfolio's universe. [Elton Ch.13]
  BR-BM-02: Market index benchmarks rebalance per index methodology. [Standard]
  BR-BM-03: Custom benchmarks rebalance per defined frequency. [Chan Ch.1]
  BR-BM-04: Active return = R_p - R_b. [Grinold & Kahn Ch.5]
  BR-BM-05: Tracking error = σ(R_p - R_b). [Grinold & Kahn Ch.5]
  BR-BM-06: Information Ratio = Active Return / Tracking Error. [Grinold & Kahn Ch.5, Palomar Ch.6]

Evidence References:
  - BR-02-elton9-FX-001 (international benchmark)
  - BR-02-benninga-ch09-Efficient-002 (market portfolio M)
  - BR-02-chan-ch01-Backtest-001/002/003 (benchmark comparison)
  - BR-02-gt-IR-001 (Information Ratio)
  - BR-02-palomar-IR-001 (IR vs benchmark)
"""
from __future__ import annotations

from decimal import Decimal
from enum import Enum


class BenchmarkType(Enum):
    MARKET_INDEX = "MARKET_INDEX"
    CUSTOM = "CUSTOM"

    def __str__(self) -> str:
        return self.name


class Benchmark:
    """A reference portfolio used to compare performance (DG-01)."""

    def __init__(
        self,
        benchmarkId: str,
        symbol: str,
        name: str,
        type: BenchmarkType,
        rebalanceFrequency: str | None = None,
    ) -> None:
        if not benchmarkId or not str(benchmarkId).strip():
            raise ValueError("benchmarkId")
        if not isinstance(type, BenchmarkType):
            raise ValueError("type phải là BenchmarkType")
        self._benchmarkId = str(benchmarkId)
        self._symbol = str(symbol)
        self._name = str(name)
        self._type = type
        self._rebalanceFrequency = rebalanceFrequency

    @property
    def benchmarkId(self) -> str:
        return self._benchmarkId

    @property
    def symbol(self) -> str:
        return self._symbol

    @property
    def name(self) -> str:
        return self._name

    @property
    def type(self) -> BenchmarkType:
        return self._type

    @property
    def rebalanceFrequency(self) -> str | None:
        return self._rebalanceFrequency

    def __repr__(self) -> str:
        return f"Benchmark({self._benchmarkId!r}, {self._symbol!r})"

    # --- calculations ---
    def activeReturn(self, portfolioReturn: Decimal) -> Decimal:
        """BR-BM-04: Active return = R_p - R_b.
        
        Source: Grinold & Kahn Ch.5 (p.6-8).
        Evidence: BR-02-gt-IR-001.
        """
        # Benchmark return would be provided externally
        raise NotImplementedError("benchmarkReturn must be provided")

    def trackingError(self, portfolioReturns: Sequence[Decimal], benchmarkReturns: Sequence[Decimal]) -> Decimal:
        """BR-BM-05: Tracking error = σ(R_p - R_b).
        
        Source: Grinold & Kahn Ch.5.
        Evidence: BR-02-gt-IR-001, BR-02-palomar-IR-001.
        """
        if len(portfolioReturns) != len(benchmarkReturns) or len(portfolioReturns) < 2:
            return Decimal(0)
        active_returns = [p - b for p, b in zip(portfolioReturns, benchmarkReturns)]
        from fml.dom.formula.finance_math import FinanceMath
        return FinanceMath.stdev(active_returns)

    def informationRatio(self, activeReturn: Decimal, trackingError: Decimal) -> Decimal:
        """BR-BM-06: IR = Active Return / Tracking Error.
        
        Source: Grinold & Kahn Ch.5, Palomar Ch.6 §6.3.5.
        Evidence: BR-02-gt-IR-001, BR-02-palomar-IR-001.
        """
        if trackingError == 0:
            return Decimal(0)
        return activeReturn / trackingError