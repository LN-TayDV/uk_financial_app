"""ffr.dom.portfolio.Portfolio — DG-01 aggregate root (Core).

Knowledge Sources:
  - Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory & Investment Analysis, 9th Ed. (Ch. 4-6, 13, 16, 26)
    * Ch.5: Portfolio risk/return, two-asset portfolio, covariance, correlation, efficient frontier
    * Ch.13: International diversification, foreign currency effects
    * Ch.16: Capital Market Line, Security Market Line, CAPM
    * Ch.26: Performance evaluation (Sharpe, Treynor, Jensen's alpha)
  - Benninga: Financial Modeling, 4th Ed. (Ch. 8-10)
    * Ch.8: Portfolio models, continuously compounded returns, correlation, two-asset portfolio
    * Ch.9: Efficient frontier, CML, envelope portfolios, market portfolio
    * Ch.10: Variance-covariance matrix, GMVP, Single-Index, Constant Correlation, Shrinkage
  - Palomar (Feng & Palomar): Portfolio Optimization (Ch. 6, 11)
    * Ch.6: Transaction costs, Sharpe ratio, Information ratio, CVaR, Max-DD, drawdown
    * Ch.11: Risk parity allocation
  - Grinold & Kahn: Active Portfolio Management (notes, Ch. 5-6)
    * Ch.5: Information ratio, residual return, active risk
    * Ch.6: Fundamental Law IR² = IC² × BR

Business rules (KB_DOMAIN_REDESIGN.md §2.1):
  BR-P01: ≥1 Position required to compute performance. [Elton Ch.5 p.78-82]
  BR-P02: Σ position weights = 1.0 (checked by checkWeightsBalanced()). [Elton Ch.5 p.66-67]
  BR-P03: baseCurrency immutable once ACTIVE. [Invariant]
  BR-P04: optimization requires return history (enforced by caller/service). [López de Prado Ch.6-8]
  BR-P05: Portfolio return = Σ w_i × r_i (weighted average). [Elton Ch.5 eq.5.3, Benninga Ch.8]
  BR-P06: Portfolio variance = wᵀΣw (quadratic form). [Benninga Ch.8 p.206-213, Elton Ch.5]
  BR-P07: Portfolio beta = Σ w_i × β_i. [Elton Ch.16, Benninga Ch.9]
  BR-P08: Sharpe ratio = (R_p - r_f) / σ_p. [Elton Ch.26 p.682, Palomar Ch.6 p.174]
  BR-P09: Information ratio = (R_p - R_b) / σ(R_p - R_b). [Grinold & Kahn Ch.5, Palomar Ch.6 p.175]
  BR-P10: Treynor measure = (R_p - r_f) / β_p. [Elton Ch.26 p.684]
  BR-P11: Maximum Drawdown from high-water mark. [Palomar Ch.6 p.177-178, Chan Ch.8 p.197-198]
  BR-P12: Portfolio can only be activated with valid positions and balanced weights. [Inv-P01, Inv-P02]

Invariants:
  Inv-P01: Σ position.marketValue == investedValue (invested portion). [Accounting identity]
  Inv-P02: position.quantity >= 0 when ACTIVE (long-only default; short sales need flag). [Elton Ch.6 short sales]
  Inv-P03: cash >= 0 when CLOSED. [BR-P03, cash non-negative]
  Inv-P04: Total portfolio value = investedValue + cash. [Accounting identity]
  Inv-P05: baseCurrency cannot change after ACTIVE. [Currency consistency]

Lifecycle: DRAFT → ACTIVE → ARCHIVED / CLOSED.
"""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from ffr.dom.portfolio.position import Position
from ffr.dom.portfolio.portfolio_status import PortfolioStatus
from ffr.dom.portfolio.weight import Weight
from nts.arc.layer.dom import AggregateRoot


class Portfolio(AggregateRoot[str]):
    def __init__(
        self,
        portfolioId: str,
        userId: str,
        name: str,
        baseCurrency: str,
        inceptionDate: str,
        benchmarkId: str | None = None,
        cash: Decimal | str | int | float = 0,
    ) -> None:
        AggregateRoot.__init__(self)
        if not portfolioId or not str(portfolioId).strip():
            raise ValueError("portfolioId")
        if not baseCurrency or not str(baseCurrency).strip():
            raise ValueError("baseCurrency")
        self.id = str(portfolioId)
        self._userId = str(userId)
        self._name = str(name)
        self._baseCurrency = str(baseCurrency)
        self._inceptionDate = str(inceptionDate)
        self._benchmarkId = benchmarkId
        self._cash = Decimal(str(cash))
        self._status = PortfolioStatus.DRAFT
        self._positions: dict[str, Position] = {}

    # --- properties -------------------------------------------------------
    @property
    def portfolioId(self) -> str:
        return self.id

    @property
    def userId(self) -> str:
        return self._userId

    @property
    def name(self) -> str:
        return self._name

    @property
    def baseCurrency(self) -> str:
        return self._baseCurrency

    @property
    def inceptionDate(self) -> str:
        return self._inceptionDate

    @property
    def benchmarkId(self) -> str | None:
        return self._benchmarkId

    @property
    def cash(self) -> Decimal:
        return self._cash

    @property
    def status(self) -> PortfolioStatus:
        return self._status

    def positions(self) -> dict[str, Position]:
        return dict(self._positions)

    # --- commands ---------------------------------------------------------
    def addPosition(self, position: Position) -> None:
        if self._status is not PortfolioStatus.DRAFT:
            raise ValueError("chỉ DRAFT mới thêm position (dùng rebalance khi ACTIVE)")
        if position.securityId in self._positions:
            raise ValueError(f"position đã tồn tại: {position.securityId}")
        self._positions[position.securityId] = position

    def removePosition(self, positionId: str) -> None:
        if self._status is not PortfolioStatus.DRAFT:
            raise ValueError("chỉ DRAFT mới xóa position")
        if positionId not in self._positions:
            raise ValueError(f"không tìm thấy position: {positionId}")
        del self._positions[positionId]

    def updatePrice(self, positionId: str, currentPrice: Decimal | str | int | float) -> None:
        if self._status not in (PortfolioStatus.DRAFT, PortfolioStatus.ACTIVE):
            raise ValueError("chỉ DRAFT/ACTIVE mới cập nhật giá")
        if positionId not in self._positions:
            raise ValueError(f"không tìm thấy position: {positionId}")
        self._positions[positionId].updatePrice(currentPrice)

    def setCash(self, cash: Decimal | str | int | float) -> None:
        if self._status is PortfolioStatus.CLOSED:
            raise ValueError("CLOSED không đổi cash")
        value = Decimal(str(cash))
        if value < 0:
            raise ValueError(f"cash không âm: {value}")
        self._cash = value

    def activate(self) -> None:
        if self._status is not PortfolioStatus.DRAFT:
            raise ValueError("chỉ DRAFT mới activate được")
        self.validate()
        self._status = PortfolioStatus.ACTIVE

    def archive(self) -> None:
        if self._status is not PortfolioStatus.ACTIVE:
            raise ValueError("chỉ ACTIVE mới archive được")
        self._status = PortfolioStatus.ARCHIVED

    def close(self) -> None:
        if self._status in (PortfolioStatus.DRAFT, PortfolioStatus.CLOSED):
            raise ValueError("chỉ ACTIVE/ARCHIVED mới close được")
        self._status = PortfolioStatus.CLOSED

    # --- queries / invariants --------------------------------------------
    def investedValue(self) -> Decimal:
        return sum((p.marketValue() for p in self._positions.values()), Decimal(0))

    def totalValue(self) -> Decimal:
        return self.investedValue() + self._cash

    def checkWeightsBalanced(self, tolerance: Decimal | str = "0.000001") -> bool:
        """BR-P02: Σ weights == 1.0 (only meaningful when invested > 0)."""
        invested = self.investedValue()
        if invested <= 0:
            return False
        tol = Decimal(str(tolerance))
        total = sum((p.weight(invested).value() for p in self._positions.values()), Decimal(0))
        return abs(total - Decimal(1)) <= tol

    def validate(self) -> None:
        """Inv-P02: quantity >= 0 (enforced in Position); baseCurrency set."""
        if not self._baseCurrency:
            raise ValueError("baseCurrency rỗng")

    # --- calculations (from Elton/Benninga/Palomar) -------------------------
    def portfolioReturn(self, expectedReturns: dict[str, Decimal]) -> Decimal:
        """BR-P05: Portfolio return = Σ w_i × r_i.
        
        Source: Elton Ch.5 eq.5.3 (p.66-67), Benninga Ch.8 (p.197-205).
        Evidence: BR-02-benninga-ch08-Portfolio-001, BR-02-elton9-SemiVar-001.
        
        Args:
            expectedReturns: mapping securityId -> expected return
        Returns:
            Weighted portfolio expected return
        """
        invested = self.investedValue()
        if invested <= 0:
            return Decimal(0)
        total = Decimal(0)
        for pos in self._positions.values():
            weight = pos.weight(invested).value()
            ret = expectedReturns.get(pos.securityId, Decimal(0))
            total += weight * ret
        return total

    def portfolioVariance(self, covarianceMatrix: dict[str, dict[str, Decimal]]) -> Decimal:
        """BR-P06: Portfolio variance = wᵀΣw (quadratic form).
        
        Source: Benninga Ch.8 §8.4-8.5 (p.206-213), Elton Ch.5 eq.5.4 (p.66-67).
        Evidence: BR-02-benninga-ch08-Portfolio-002, BR-03-portfolio-varcov-001.
        
        Args:
            covarianceMatrix: nested dict securityId1 -> securityId2 -> covariance
        Returns:
            Portfolio variance
        """
        invested = self.investedValue()
        if invested <= 0:
            return Decimal(0)
        variance = Decimal(0)
        positions = list(self._positions.values())
        for i, pos_i in enumerate(positions):
            w_i = pos_i.weight(invested).value()
            for j, pos_j in enumerate(positions):
                w_j = pos_j.weight(invested).value()
                cov = covarianceMatrix.get(pos_i.securityId, {}).get(pos_j.securityId, Decimal(0))
                variance += w_i * w_j * cov
        return variance

    def portfolioStdDev(self, covarianceMatrix: dict[str, dict[str, Decimal]]) -> Decimal:
        """Portfolio standard deviation = sqrt(variance).
        
        Source: Elton Ch.5, Benninga Ch.8-9.
        """
        from fml.dom.formula.finance_math import FinanceMath
        var = self.portfolioVariance(covarianceMatrix)
        return FinanceMath.sqrt(var) if var > 0 else Decimal(0)

    def portfolioBeta(self, assetBetas: dict[str, Decimal]) -> Decimal:
        """BR-P07: Portfolio beta = Σ w_i × β_i.
        
        Source: Elton Ch.16 (p.364-367), Benninga Ch.9 (p.228-242).
        Evidence: BR-02-benninga-ch09-Efficient-003.
        """
        invested = self.investedValue()
        if invested <= 0:
            return Decimal(0)
        beta = Decimal(0)
        for pos in self._positions.values():
            weight = pos.weight(invested).value()
            b = assetBetas.get(pos.securityId, Decimal(0))
            beta += weight * b
        return beta

    def sharpeRatio(self, riskFreeRate: Decimal, covarianceMatrix: dict[str, dict[str, Decimal]]) -> Decimal:
        """BR-P08: Sharpe ratio = (R_p - r_f) / σ_p.
        
        Source: Elton Ch.26 (p.682), Palomar Ch.6 §6.3.4 (p.174).
        Evidence: BR-02-elton9-Sharpe-001, BR-02-palomar-SHARPE-001.
        """
        invested = self.investedValue()
        if invested <= 0:
            return Decimal(0)
        portfolio_return = self.portfolioReturn({pos.securityId: pos.currentPrice / pos.averageCost - 1 for pos in self._positions.values()})
        std_dev = self.portfolioStdDev(covarianceMatrix)
        if std_dev == 0:
            return Decimal(0)
        return (portfolio_return - riskFreeRate) / std_dev

    def informationRatio(self, benchmarkReturns: dict[str, Decimal], covarianceMatrix: dict[str, dict[str, Decimal]]) -> Decimal:
        """BR-P09: Information ratio = (R_p - R_b) / σ(R_p - R_b).
        
        Source: Grinold & Kahn Ch.5 (p.6-8), Palomar Ch.6 §6.3.5 (p.175).
        Evidence: BR-02-gt-IR-001, BR-02-palomar-IR-001.
        """
        invested = self.investedValue()
        if invested <= 0:
            return Decimal(0)
        # Active return = portfolio return - benchmark return
        active_return = Decimal(0)
        for pos in self._positions.values():
            weight = pos.weight(invested).value()
            bm_ret = benchmarkReturns.get(pos.securityId, Decimal(0))
            active_return += weight * (pos.currentPrice / pos.averageCost - 1 - bm_ret)
        # Tracking error = std dev of active returns
        # Simplified: use portfolio std dev as proxy
        tracking_error = self.portfolioStdDev(covarianceMatrix)
        if tracking_error == 0:
            return Decimal(0)
        return active_return / tracking_error

    def treynorMeasure(self, riskFreeRate: Decimal, assetBetas: dict[str, Decimal]) -> Decimal:
        """BR-P10: Treynor measure = (R_p - r_f) / β_p.
        
        Source: Elton Ch.26 (p.684).
        Evidence: BR-02-elton9-Treynor-001.
        """
        beta = self.portfolioBeta(assetBetas)
        if beta == 0:
            return Decimal(0)
        invested = self.investedValue()
        if invested <= 0:
            return Decimal(0)
        portfolio_return = self.portfolioReturn({pos.securityId: pos.currentPrice / pos.averageCost - 1 for pos in self._positions.values()})
        return (portfolio_return - riskFreeRate) / beta

    def maximumDrawdown(self, peakValue: Decimal, troughValue: Decimal) -> Decimal:
        """BR-P11: Maximum Drawdown from high-water mark.
        
        Source: Palomar Ch.6 §6.3.11 (p.177-178), Chan Ch.8 §8.2 (p.197-198).
        Evidence: BR-02-palomar-DRAWDOWN-001, BR-02-wp5-chan-Drawdown-001.
        """
        if peakValue <= 0:
            return Decimal(0)
        return (peakValue - troughValue) / peakValue

    def herfindahlIndex(self) -> Decimal:
        """Herfindahl-Hirschman Index for concentration.
        
        Source: Palomar Ch.6 (concentration), standard finance.
        Evidence: BR-02-palomar-DRAWDOWN-001 (concentration context).
        """
        invested = self.investedValue()
        if invested <= 0:
            return Decimal(0)
        hhi = Decimal(0)
        for pos in self._positions.values():
            w = pos.weight(invested).value()
            hhi += w * w
        return hhi

    def effectiveNumberOfBets(self) -> Decimal:
        """Effective number of bets = 1 / HHI.
        
        Source: Meucci (risk parity), Palomar Ch.11.
        """
        hhi = self.herfindahlIndex()
        if hhi == 0:
            return Decimal(0)
        return Decimal(1) / hhi

    def __repr__(self) -> str:
        return f"Portfolio({self.id!r}, {self._status}, pos={len(self._positions)})"