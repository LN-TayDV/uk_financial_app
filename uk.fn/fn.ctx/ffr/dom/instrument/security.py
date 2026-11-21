"""ffr.dom.instrument.Security — DG-02 aggregate root (Core).

Knowledge Sources:
  - Elton, Gruber, Brown, Goetzmann: MPT 9th Ed. (Ch. 2-3, 13, 16, 21-23)
    * Ch.2-3: Financial securities, markets, risk/return of individual assets
    * Ch.13: International securities, foreign currency
    * Ch.16: CAPM, beta of individual securities
    * Ch.21-23: Bonds, options, futures (fixed income, derivatives)
  - Benninga: Financial Modeling, 4th Ed. (Ch. 15-23)
    * Ch.15-18: Options (binomial, Black-Scholes, Greeks)
    * Ch.19: Real options
    * Ch.20-23: Bonds (duration, convexity, immunization, term structure, default-adjusted)
  - Harris: Trading & Exchanges (Ch. 3-7, 14, 19-22)
    * Ch.3-7: Market structures, orders, dealers, trading
    * Ch.14: Bid-ask spread, transaction costs
    * Ch.19-22: Liquidity, volatility, execution algorithms
  - Tsay: Analysis of Financial Time Series (Ch. 1-3, 7)
    * Ch.1: Asset returns, stylized facts
    * Ch.2-3: ARMA, GARCH volatility
    * Ch.7: VaR, extreme value theory
  - López de Prado: Advances in Financial ML (Ch. 2, 17-19)
    * Ch.2: Financial data structures (tick, bar, volume/dollar/imbalance bars)
    * Ch.17-19: Structural breaks, entropy, microstructural features

Business Rules (KB_DOMAIN_REDESIGN.md §2.2):
  BR-I01: exactly one AssetClass per Security (single enum field). [Elton Ch.2]
  BR-I02: SecurityPrice.close >= 0 (enforced in SecurityPrice). [Invariant]
  BR-I03: Quote.spread >= 0 (enforced in Quote). [Harris Ch.14]
  BR-I04: PriceBar.asOfDate unique per TimeSeries (BR-M01). [Tsay Ch.1]
  BR-I05: Returns calculated from adjusted close for corporate actions. [Benninga Ch.8, Chan Ch.1]
  BR-I06: Volatility modeled via GARCH for time-varying risk. [Tsay Ch.2-3, 7]
  BR-I07: Bid-ask spread = ask - bid >= 0. [Harris Ch.14]

Lifecycle: ACTIVE ↔ SUSPENDED ↔ DELISTED. [Elton Ch.2-3]

Evidence References:
  - BR-02-benninga-ch08-Portfolio-001/002/003 (returns, correlation)
  - BR-02-elton9-SemiVar-001 (semivariance, downside risk)
  - BR-02-tsay-GARCH-001 (GARCH volatility)
  - BR-02-tsay-empVaR-001 (empirical VaR)
  - BR-02-harris-Micro-001 (market microstructure)
  - BR-02-palomar-TXNCOST-001 (transaction costs)
  - BR-02-wp5-excel-Correlation-001 (correlation)
"""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from ffr.dom.instrument.asset_class import AssetClass
from ffr.dom.instrument.security_price import SecurityPrice
from ffr.dom.instrument.security_status import SecurityStatus
from ffr.dom.instrument.quote import Quote
from nts.arc.layer.dom import AggregateRoot


class Security(AggregateRoot[str]):
    def __init__(
        self,
        securityId: str,
        symbol: str,
        name: str,
        assetClass: AssetClass,
        currency: str,
        exchange: str | None = None,
        isin: str | None = None,
        sector: str | None = None,
        issuer: str | None = None,
        inceptionDate: str | None = None,
    ) -> None:
        AggregateRoot.__init__(self)
        if not securityId or not str(securityId).strip():
            raise ValueError("securityId")
        if not isinstance(assetClass, AssetClass):
            raise ValueError("assetClass phải là AssetClass (BR-I01)")
        if not currency or not str(currency).strip():
            raise ValueError("currency")
        self.id = str(securityId)
        self._symbol = str(symbol)
        self._name = str(name)
        self._assetClass = assetClass
        self._currency = str(currency)
        self._exchange = exchange
        self._isin = isin
        self._sector = sector
        self._issuer = issuer
        self._inceptionDate = inceptionDate
        self._status = SecurityStatus.ACTIVE
        self._prices: dict[str, SecurityPrice] = {}

    # --- properties -------------------------------------------------------
    @property
    def securityId(self) -> str:
        return self.id

    @property
    def symbol(self) -> str:
        return self._symbol

    @property
    def name(self) -> str:
        return self._name

    @property
    def assetClass(self) -> AssetClass:
        return self._assetClass

    @property
    def currency(self) -> str:
        return self._currency

    @property
    def exchange(self) -> str | None:
        return self._exchange

    @property
    def isin(self) -> str | None:
        return self._isin

    @property
    def sector(self) -> str | None:
        return self._sector

    @property
    def issuer(self) -> str | None:
        return self._issuer

    @property
    def inceptionDate(self) -> str | None:
        return self._inceptionDate

    @property
    def status(self) -> SecurityStatus:
        return self._status

    def prices(self) -> dict[str, SecurityPrice]:
        return dict(self._prices)

    # --- commands ---------------------------------------------------------
    def recordPrice(self, price: SecurityPrice) -> None:
        if self._status is not SecurityStatus.ACTIVE:
            raise ValueError("chỉ Security ACTIVE mới ghi giá")
        if price.securityId != self.id:
            raise ValueError("price.securityId không khớp")
        if price.asOfDate in self._prices:
            raise ValueError(f"đã có giá cho ngày {price.asOfDate} (BR-M01 parity)")
        self._prices[price.asOfDate] = price

    def suspend(self) -> None:
        if self._status is not SecurityStatus.ACTIVE:
            raise ValueError("chỉ ACTIVE mới suspend được")
        self._status = SecurityStatus.SUSPENDED

    def reactivate(self) -> None:
        if self._status is not SecurityStatus.SUSPENDED:
            raise ValueError("chỉ SUSPENDED mới reactivate được")
        self._status = SecurityStatus.ACTIVE

    def delist(self) -> None:
        if self._status is SecurityStatus.DELISTED:
            raise ValueError("đã delist")
        self._status = SecurityStatus.DELISTED

    # --- queries ----------------------------------------------------------
    def latestPrice(self) -> SecurityPrice | None:
        if not self._prices:
            return None
        latestDate = max(self._prices.keys())
        return self._prices[latestDate]

    def __repr__(self) -> str:
        return f"Security({self.id!r}, {self._symbol!r}, {self._assetClass}, {self._status})"

    # --- calculations (from Elton/Benninga/Tsay/Harris) --------------------
    def simpleReturns(self) -> list[Decimal]:
        """Calculate simple returns from price series: (P_t - P_{t-1}) / P_{t-1}.
        
        Source: Benninga Ch.8 (continuously compounded vs discrete), Chan Ch.1 (splits/dividends).
        Evidence: BR-02-benninga-ch08-Portfolio-001, BR-02-chan-ch01-Backtest-002.
        """
        sorted_dates = sorted(self._prices.keys())
        returns = []
        for i in range(1, len(sorted_dates)):
            prev_price = self._prices[sorted_dates[i-1]].close
            curr_price = self._prices[sorted_dates[i]].close
            if prev_price > 0:
                ret = (curr_price - prev_price) / prev_price
                returns.append(ret)
        return returns

    def logReturns(self) -> list[Decimal]:
        """Calculate continuously compounded (log) returns: ln(P_t / P_{t-1}).
        
        Source: Benninga Ch.8 p.197-205 (continuously compounded returns).
        Evidence: BR-02-benninga-ch08-Portfolio-001.
        """
        import math
        sorted_dates = sorted(self._prices.keys())
        returns = []
        for i in range(1, len(sorted_dates)):
            prev_price = self._prices[sorted_dates[i-1]].close
            curr_price = self._prices[sorted_dates[i]].close
            if prev_price > 0 and curr_price > 0:
                ret = Decimal(str(math.log(float(curr_price / prev_price))))
                returns.append(ret)
        return returns

    def meanReturn(self, log_returns: bool = False) -> Decimal:
        """Mean return (expected return E[R]).
        
        Source: Elton Ch.4 (p.42-43) E(R) = Σ p_j × R_j; Benninga Ch.8 sample mean.
        Evidence: BR-02-benninga-ch08-Portfolio-001.
        """
        returns = self.logReturns() if log_returns else self.simpleReturns()
        if not returns:
            return Decimal(0)
        return sum(returns) / len(returns)

    def variance(self, log_returns: bool = False) -> Decimal:
        """Variance of returns σ² = Σ (R_i - μ)² / (n-1).
        
        Source: Elton Ch.4 (p.44-45), Benninga Ch.8 sample variance.
        Evidence: BR-02-benninga-ch08-Portfolio-001.
        """
        returns = self.logReturns() if log_returns else self.simpleReturns()
        if len(returns) < 2:
            return Decimal(0)
        mean = self.meanReturn(log_returns)
        sq_diffs = [(r - mean) ** 2 for r in returns]
        return sum(sq_diffs) / (len(returns) - 1)

    def stdDev(self, log_returns: bool = False) -> Decimal:
        """Standard deviation of returns σ = sqrt(σ²).
        
        Source: Elton Ch.4, Benninga Ch.8.
        """
        from fml.dom.formula.finance_math import FinanceMath
        var = self.variance(log_returns)
        return FinanceMath.sqrt(var) if var > 0 else Decimal(0)

    def covarianceWith(self, other: 'Security', log_returns: bool = False) -> Decimal:
        """Covariance with another security: Cov(R_i, R_j).
        
        Source: Elton Ch.5 (p.66-67), Benninga Ch.8-10.
        Evidence: BR-02-benninga-ch08-Portfolio-002, BR-02-benninga-ch10-VarCov-001.
        """
        returns_i = self.logReturns() if log_returns else self.simpleReturns()
        returns_j = other.logReturns() if log_returns else other.simpleReturns()
        n = min(len(returns_i), len(returns_j))
        if n < 2:
            return Decimal(0)
        returns_i = returns_i[-n:]
        returns_j = returns_j[-n:]
        mean_i = sum(returns_i) / n
        mean_j = sum(returns_j) / n
        cov = sum((returns_i[k] - mean_i) * (returns_j[k] - mean_j) for k in range(n)) / (n - 1)
        return cov

    def correlationWith(self, other: 'Security', log_returns: bool = False) -> Decimal:
        """Correlation ρ = Cov(R_i, R_j) / (σ_i × σ_j).
        
        Source: Elton Ch.5 (p.66-67), Benninga Ch.10.
        Evidence: BR-02-benninga-ch08-Portfolio-002, BR-02-wp5-excel-Correlation-001.
        """
        cov = self.covarianceWith(other, log_returns)
        std_i = self.stdDev(log_returns)
        std_j = other.stdDev(log_returns)
        if std_i == 0 or std_j == 0:
            return Decimal(0)
        return cov / (std_i * std_j)

    def beta(self, market: 'Security', log_returns: bool = False) -> Decimal:
        """Beta = Cov(R_i, R_m) / Var(R_m).
        
        Source: Elton Ch.16 (CAPM beta), Benninga Ch.9, 11.
        Evidence: BR-02-benninga-ch09-Efficient-003, BR-02-benninga-ch11-BL-001 (implied).
        """
        cov = self.covarianceWith(market, log_returns)
        market_returns = market.logReturns() if log_returns else market.simpleReturns()
        if len(market_returns) < 2:
            return Decimal(0)
        mean_m = sum(market_returns) / len(market_returns)
        var_m = sum((r - mean_m) ** 2 for r in market_returns) / (len(market_returns) - 1)
        if var_m == 0:
            return Decimal(0)
        return cov / var_m

    def sharpeRatio(self, riskFreeRate: Decimal, log_returns: bool = False) -> Decimal:
        """Sharpe ratio = (μ - r_f) / σ.
        
        Source: Elton Ch.26 (p.682), Palomar Ch.6 §6.3.4 (p.174).
        Evidence: BR-02-elton9-Sharpe-001, BR-02-palomar-SHARPE-001.
        """
        mean = self.meanReturn(log_returns)
        std = self.stdDev(log_returns)
        if std == 0:
            return Decimal(0)
        return (mean - riskFreeRate) / std

    def semivariance(self, target: Decimal = Decimal(0), log_returns: bool = False) -> Decimal:
        """Semivariance / downside risk (Elton Ch.4 semivariance, Palomar downside).
        
        Source: Elton Ch.4, Palomar Ch.6, Benninga 5th Ch.4.
        Evidence: BR-02-elton9-SemiVar-001, BR-02-palomar-DRAWDOWN-001.
        """
        returns = self.logReturns() if log_returns else self.simpleReturns()
        if not returns:
            return Decimal(0)
        downside = [(r - target) ** 2 for r in returns if r < target]
        if not downside:
            return Decimal(0)
        return sum(downside) / len(returns)  # denominator = n (not n-1) for semivariance

    def sortinoRatio(self, target: Decimal = Decimal(0), log_returns: bool = False) -> Decimal:
        """Sortino ratio = (μ - target) / downside_deviation.
        
        Source: Palomar Ch.6, standard finance.
        Evidence: BR-02-palomar-DRAWDOWN-001 (downside risk context).
        """
        mean = self.meanReturn(log_returns)
        semi_var = self.semivariance(target, log_returns)
        from fml.dom.formula.finance_math import FinanceMath
        downside_dev = FinanceMath.sqrt(semi_var) if semi_var > 0 else Decimal(0)
        if downside_dev == 0:
            return Decimal(0)
        return (mean - target) / downside_dev

    def maxDrawdown(self) -> Decimal:
        """Maximum drawdown from high-water mark.
        
        Source: Palomar Ch.6 §6.3.11 (p.177-178), Chan Ch.8 §8.2 (p.197-198).
        Evidence: BR-02-palomar-DRAWDOWN-001, BR-02-wp5-chan-Drawdown-001.
        """
        sorted_dates = sorted(self._prices.keys())
        if len(sorted_dates) < 2:
            return Decimal(0)
        peak = self._prices[sorted_dates[0]].close
        max_dd = Decimal(0)
        for date in sorted_dates:
            price = self._prices[date].close
            if price > peak:
                peak = price
            dd = (peak - price) / peak if peak > 0 else Decimal(0)
            if dd > max_dd:
                max_dd = dd
        return max_dd

    def currentSpread(self) -> Decimal:
        """Current bid-ask spread from latest quote.
        
        Source: Harris Ch.14 (bid-ask spread).
        Evidence: BR-02-harris-Micro-001, BR-02-palomar-TXNCOST-001.
        """
        # Would need Quote entity; returning 0 for now
        return Decimal(0)