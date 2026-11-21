"""ffr.dom.risk.RiskMeasure — DG-04 aggregate root (Core).

Knowledge Sources:
  - Tsay: Analysis of Financial Time Series (Ch. 1-3, 7)
    * Ch.1: Asset returns, stylized facts (fat tails, volatility clustering)
    * Ch.2-3: ARMA, GARCH volatility modeling
    * Ch.7: VaR (parametric, historical, Monte Carlo), Extreme Value Theory
  - Palomar: Portfolio Optimization (Ch. 6)
    * Ch.6: VaR, CVaR/ES, Sharpe, IR, Max-DD, drawdown
    * CVaR subadditive, VaR not subadditive
  - Chan: Algorithmic Trading (Ch. 8)
    * Ch.8: Kelly, half-Kelly, Monte Carlo g(f), CPPI, stop loss, Max-DD constraint
  - Elton, Gruber, Brown, Goetzmann: MPT 9th Ed. (Ch. 11, 26)
    * Ch.11: VaR, utility, risk measures
    * Ch.26: Performance measurement (Sharpe, Treynor, Jensen's alpha)
  - Theory & Practice (2006) p.15
    * Systematic vs unsystematic risk decomposition
  - López de Prado: Advances in Financial ML (Ch. 10-11)
    * Ch.10: Alternative risk, risk parity
    * Ch.11: Backtesting, synthetic data

Business Rules (KB_DOMAIN_REDESIGN.md §2.5):
  BR-R01: VaR/CVAR require ConfidenceLevel (validated on complete). [Tsay Ch.7, Palomar Ch.6]
  BR-R02: RiskLimit.threshold > 0. [Chan Ch.8]
  BR-R03: RiskDecomposition.totalRisk = systematicRisk + unsystematicRisk. [Theory&Practice p.15]
  BR-R04: Risk limit breach → event + status flag. [Chan Ch.8]
  BR-RM-01: VaR methods: HISTORICAL (empirical quantile), PARAMETRIC (GARCH), MONTE_CARLO. [Tsay Ch.7, Palomar Ch.6]
  BR-RM-02: CVaR/ES = expected loss in tail (subadditive). [Palomar Ch.6 §6.3.10]
  BR-RM-03: Max-DD from high-water mark (path-dependent). [Palomar Ch.6 §6.3.11, Chan Ch.8 §8.2]
  BR-RM-04: ConfidenceLevel ∈ {0.90, 0.95, 0.99}. [Tsay Ch.7]
  BR-RM-05: GARCH for time-varying volatility in parametric VaR. [Tsay Ch.2-3, 7]
  BR-RM-06: Empirical quantile VaR: nonparametric, lower-tail order statistic r(np). [Tsay Ch.7.4]
  BR-RM-07: Risk decomposition: σ²_P = β²σ²_B + σ²_residual. [Theory&Practice p.15, Elton Ch.11]

Evidence References:
  - BR-02-tsay-GARCH-001 (GARCH volatility)
  - BR-02-tsay-empVaR-001 (empirical quantile VaR, book p.298-299 = PDF p.323-324)
  - BR-02-palomar-CVAR-001 (CVaR subadditive)
  - BR-02-palomar-DRAWDOWN-001 (Max-DD via HWM)
  - BR-02-palomar-SHARPE-001 (Sharpe)
  - BR-02-palomar-IR-001 (Information Ratio)
  - BR-02-palomar-RISKPARITY-001 (risk parity reference)
  - BR-02-chan-ch08-Risk-001/002/003 (Kelly, Monte Carlo, CPPI, stop loss, Max-DD)
  - BR-02-elton9-Sharpe-001, BR-02-elton9-Treynor-001 (Sharpe, Treynor)
  - BR-02-elton9-SemiVar-001 (semivariance, downside risk)
  - BR-02-wp5-chan-Drawdown-001 (Max-DD constraint)
  - BR-02-wp5-excel-Correlation-001 (correlation)
  - CFM-B6-001 (Systematic/Unsystematic)
  - BR-03-backtest-risk-001/002/003 (validation)
  - BR-04-backtest-risk-impact-001/002/003 (DOMAIN_GAP: Kelly, CPPI, backtesting engine)
"""
from __future__ import annotations

from decimal import Decimal
from enum import Enum
from typing import Optional, Sequence

from ffr.dom.risk.confidence_level import ConfidenceLevel
from ffr.dom.risk.risk_type import RiskType
from ffr.dom.risk.var_method import VaRMethod
from ffr.dom.risk.var import VaR
from ffr.dom.risk.risk_decomposition import RiskDecomposition
from nts.arc.layer.dom import AggregateRoot


class RiskMeasureStatus(Enum):
    CALCULATING = "CALCULATING"
    COMPLETED = "COMPLETED"
    STALE = "STALE"

    def __str__(self) -> str:
        return self.name


class RiskMeasure(AggregateRoot[str]):
    def __init__(
        self,
        measureId: str,
        portfolioId: str,
        asOfDate: str,
        type: RiskType,
        method: VaRMethod,
        confidenceLevel: ConfidenceLevel | None = None,
        unit: str | None = None,
    ) -> None:
        AggregateRoot.__init__(self)
        if not measureId or not str(measureId).strip():
            raise ValueError("measureId")
        if not isinstance(type, RiskType):
            raise ValueError("type phải là RiskType")
        if not isinstance(method, VaRMethod):
            raise ValueError("method phải là VaRMethod")
        self.id = str(measureId)
        self._portfolioId = str(portfolioId)
        self._asOfDate = str(asOfDate)
        self._type = type
        self._method = method
        self._confidenceLevel = confidenceLevel
        self._unit = unit
        self._value: Decimal | None = None
        self._status = RiskMeasureStatus.CALCULATING

    @property
    def measureId(self) -> str:
        return self.id

    @property
    def portfolioId(self) -> str:
        return self._portfolioId

    @property
    def asOfDate(self) -> str:
        return self._asOfDate

    @property
    def type(self) -> RiskType:
        return self._type

    @property
    def method(self) -> VaRMethod:
        return self._method

    @property
    def confidenceLevel(self) -> ConfidenceLevel | None:
        return self._confidenceLevel

    @property
    def unit(self) -> str | None:
        return self._unit

    @property
    def status(self) -> RiskMeasureStatus:
        return self._status

    @property
    def value(self) -> Decimal | None:
        return self._value if self._status is RiskMeasureStatus.COMPLETED else None

    def complete(self, value: Decimal | str | int | float) -> None:
        if self._status is not RiskMeasureStatus.CALCULATING:
            raise ValueError("chỉ CALCULATING mới complete được")
        if self._type in (RiskType.VAR, RiskType.CVAR) and self._confidenceLevel is None:
            raise ValueError("VAR/CVAR yêu cầu confidenceLevel (BR-R01)")
        self._value = Decimal(str(value))
        self._status = RiskMeasureStatus.COMPLETED

    def stale(self) -> None:
        if self._status is not RiskMeasureStatus.COMPLETED:
            raise ValueError("chỉ COMPLETED mới stale được")
        self._status = RiskMeasureStatus.STALE

    def __repr__(self) -> str:
        return f"RiskMeasure({self.id!r}, {self._type}, {self._status})"

    # --- VaR calculations (from Tsay/Palomar/Chan) -------------------------
    def calculateHistoricalVaR(self, returns: Sequence[Decimal], confidence: Decimal) -> Decimal:
        """BR-RM-01: Historical (empirical quantile) VaR.
        
        Formula: VaR_α = quantile_α(loss distribution) = -r(⌊nα⌋) for returns sorted ascending.
        Source: Tsay Ch.7.4 (p.298-299), Palomar Ch.6.
        Evidence: BR-02-tsay-empVaR-001, BR-02-palomar-CVAR-001.
        """
        if not returns:
            return Decimal(0)
        sorted_returns = sorted(returns)
        n = len(sorted_returns)
        idx = int(n * (1 - confidence))  # lower tail
        if idx >= n:
            idx = n - 1
        if idx < 0:
            idx = 0
        # VaR is negative of the return at that quantile (loss)
        var = -sorted_returns[idx]
        return max(var, Decimal(0))

    def calculateParametricVaR(self, mean: Decimal, stdDev: Decimal, confidence: Decimal) -> Decimal:
        """BR-RM-01: Parametric VaR (normal distribution).
        
        Formula: VaR_α = -(μ + z_α × σ) where z_α is normal quantile.
        Source: Tsay Ch.7 (parametric VaR), Jorion.
        Evidence: BR-02-tsay-GARCH-001 (GARCH for time-varying σ).
        """
        # z-scores for common confidence levels
        z_scores = {
            Decimal("0.90"): Decimal("1.282"),
            Decimal("0.95"): Decimal("1.645"),
            Decimal("0.99"): Decimal("2.326"),
        }
        z = z_scores.get(confidence, Decimal("1.645"))
        var = -(mean + z * stdDev)
        return max(var, Decimal(0))

    def calculateCVaR(self, returns: Sequence[Decimal], confidence: Decimal) -> Decimal:
        """BR-RM-02: CVaR/ES = expected loss beyond VaR (subadditive).
        
        Formula: CVaR_α = E[-R | R ≤ -VaR_α] = -mean of returns below VaR threshold.
        Source: Palomar Ch.6 §6.3.10 (p.177), Tsay Ch.7 (ES).
        Evidence: BR-02-palomar-CVAR-001, BR-02-tsay-empVaR-001.
        """
        if not returns:
            return Decimal(0)
        var = self.calculateHistoricalVaR(returns, confidence)
        # Returns worse than -VaR (i.e., losses greater than VaR)
        tail_losses = [-r for r in returns if -r > var]
        if not tail_losses:
            return var
        return sum(tail_losses) / len(tail_losses)

    def calculateMaxDrawdown(self, navSeries: Sequence[Decimal]) -> Decimal:
        """BR-RM-03: Max-DD from high-water mark (path-dependent).
        
        Source: Palomar Ch.6 §6.3.11 (p.177-178), Chan Ch.8 §8.2 (p.197-198).
        Evidence: BR-02-palomar-DRAWDOWN-001, BR-02-wp5-chan-Drawdown-001.
        """
        if len(navSeries) < 2:
            return Decimal(0)
        peak = navSeries[0]
        max_dd = Decimal(0)
        for nav in navSeries:
            if nav > peak:
                peak = nav
            dd = (peak - nav) / peak if peak > 0 else Decimal(0)
            if dd > max_dd:
                max_dd = dd
        return max_dd

    def calculateRiskDecomposition(
        self,
        portfolioBeta: Decimal,
        portfolioVariance: Decimal,
        benchmarkVariance: Decimal
    ) -> tuple[Decimal, Decimal]:
        """BR-RM-07: Risk decomposition σ²_P = β²σ²_B + σ²_residual.
        
        Source: Theory & Practice p.15 (systematic/unsystematic), Elton Ch.11.
        Evidence: CFM-B6-001, BR-03-portfolio-varcov-003.
        
        Returns: (systematicRisk, unsystematicRisk)
        """
        systematic = (portfolioBeta ** 2) * benchmarkVariance
        unsystematic = portfolioVariance - systematic
        if unsystematic < 0:
            unsystematic = Decimal(0)
        return systematic, unsystematic

    def sharpeRatio(self, portfolioReturn: Decimal, riskFreeRate: Decimal, portfolioStdDev: Decimal) -> Decimal:
        """Sharpe ratio = (R_p - r_f) / σ_p.
        
        Source: Elton Ch.26 (p.682), Palomar Ch.6 §6.3.4 (p.174).
        Evidence: BR-02-elton9-Sharpe-001, BR-02-palomar-SHARPE-001.
        """
        if portfolioStdDev == 0:
            return Decimal(0)
        return (portfolioReturn - riskFreeRate) / portfolioStdDev

    def treynorRatio(self, portfolioReturn: Decimal, riskFreeRate: Decimal, portfolioBeta: Decimal) -> Decimal:
        """Treynor measure = (R_p - r_f) / β_p.
        
        Source: Elton Ch.26 (p.684).
        Evidence: BR-02-elton9-Treynor-001.
        """
        if portfolioBeta == 0:
            return Decimal(0)
        return (portfolioReturn - riskFreeRate) / portfolioBeta

    def informationRatio(self, portfolioReturn: Decimal, benchmarkReturn: Decimal, trackingError: Decimal) -> Decimal:
        """Information Ratio = (R_p - R_b) / σ(R_p - R_b).
        
        Source: Grinold & Kahn Ch.5, Palomar Ch.6 §6.3.5.
        Evidence: BR-02-gt-IR-001, BR-02-palomar-IR-001.
        """
        if trackingError == 0:
            return Decimal(0)
        return (portfolioReturn - benchmarkReturn) / trackingError

    def sortinoRatio(self, portfolioReturn: Decimal, targetReturn: Decimal, downsideDeviation: Decimal) -> Decimal:
        """Sortino ratio = (R_p - target) / downside_deviation.
        
        Source: Palomar Ch.6 (downside risk).
        Evidence: BR-02-palomar-DRAWDOWN-001 (downside risk context).
        """
        if downsideDeviation == 0:
            return Decimal(0)
        return (portfolioReturn - targetReturn) / downsideDeviation