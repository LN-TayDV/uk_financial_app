"""ffr.dom.portfolio.Position — DG-01 entity within the Portfolio aggregate.

Knowledge Sources:
  - Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory & Investment Analysis, 9th Ed. (Ch. 4-6)
    * Ch.4: Expected return E(R), variance σ², standard deviation
    * Ch.5: Two-asset portfolio, covariance, correlation, portfolio risk/return
    * Ch.6: N-asset portfolio, efficient frontier
  - Benninga: Financial Modeling, 4th Ed. (Ch. 8-9)
    * Ch.8: Continuously compounded returns, sample statistics, correlation, two-asset portfolio
    * Ch.9: Envelope portfolios, CML, SML
  - Palomar: Portfolio Optimization (Ch. 6)
    * Ch.6: Transaction costs, Sharpe, Information Ratio, CVaR, Max-DD
  - Theory & Practice (2006) p.15
    * Systematic vs unsystematic risk decomposition

Business Rules:
  BR-POS-01: quantity >= 0 (long-only default). [Elton Ch.6 short sales optional]
  BR-POS-02: averageCost >= 0, currentPrice >= 0. [Invariant]
  BR-POS-03: marketValue = quantity × currentPrice. [Accounting identity]
  BR-POS-04: unrealizedPnL = (currentPrice - averageCost) × quantity. [Accounting identity]
  BR-POS-05: weight = marketValue / portfolioValue. [Elton Ch.5 portfolio weights]
  BR-POS-06: simple return = currentPrice / averageCost - 1. [Standard]
  BR-POS-07: log return = ln(currentPrice / averageCost). [Benninga Ch.8 continuously compounded]
  BR-POS-08: contribution to portfolio return = weight × return. [Elton Ch.5]
  BR-POS-09: contribution to portfolio risk = weight × covariance with portfolio / σ_p. [Risk decomposition]

Invariants:
  Inv-POS-01: quantity >= 0 (long-only).
  Inv-POS-02: averageCost >= 0, currentPrice >= 0.
"""
from __future__ import annotations

from decimal import Decimal
import math

from ffr.dom.portfolio.weight import Weight


class Position:
    """A holding of one Security inside a Portfolio (DG-01, DERIVED from Elton).

    Invariants: quantity >= 0 (long-only default, Inv-P02); prices non-negative.
    """

    def __init__(
        self,
        positionId: str,
        securityId: str,
        quantity: Decimal | str | int | float,
        averageCost: Decimal | str | int | float,
        currentPrice: Decimal | str | int | float,
    ) -> None:
        if not positionId or not str(positionId).strip():
            raise ValueError("positionId")
        if not securityId or not str(securityId).strip():
            raise ValueError("securityId")
        self._positionId = str(positionId)
        self._securityId = str(securityId)
        self._quantity = Decimal(str(quantity))
        self._averageCost = Decimal(str(averageCost))
        self._currentPrice = Decimal(str(currentPrice))
        self.validate()

    @property
    def positionId(self) -> str:
        return self._positionId

    @property
    def securityId(self) -> str:
        return self._securityId

    @property
    def quantity(self) -> Decimal:
        return self._quantity

    @property
    def averageCost(self) -> Decimal:
        return self._averageCost

    @property
    def currentPrice(self) -> Decimal:
        return self._currentPrice

    def updatePrice(self, currentPrice: Decimal | str | int | float) -> None:
        price = Decimal(str(currentPrice))
        if price < 0:
            raise ValueError(f"currentPrice không âm: {price}")
        self._currentPrice = price

    def marketValue(self) -> Decimal:
        return self._quantity * self._currentPrice

    def unrealizedPnl(self) -> Decimal:
        return (self._currentPrice - self._averageCost) * self._quantity

    def weight(self, portfolioValue: Decimal | str | int | float) -> Weight:
        pv = Decimal(str(portfolioValue))
        if pv <= 0:
            raise ValueError(f"portfolioValue phải > 0: {pv}")
        return Weight(self.marketValue() / pv)

    def validate(self) -> None:
        if self._quantity < 0:
            raise ValueError(f"quantity không âm (long-only): {self._quantity}")
        if self._averageCost < 0 or self._currentPrice < 0:
            raise ValueError("averageCost/currentPrice không âm")

    # --- calculations (from Elton/Benninga) -------------------------------
    def simpleReturn(self) -> Decimal:
        """Simple return = currentPrice / averageCost - 1.
        
        Source: Standard finance, Benninga Ch.8 (continuously compounded vs discrete).
        """
        if self._averageCost == 0:
            return Decimal(0)
        return self._currentPrice / self._averageCost - Decimal(1)

    def logReturn(self) -> Decimal:
        """Continuously compounded (log) return = ln(currentPrice / averageCost).
        
        Source: Benninga Ch.8 p.197-205 (continuously compounded returns).
        Evidence: BR-02-benninga-ch08-Portfolio-001.
        """
        if self._averageCost == 0 or self._currentPrice == 0:
            return Decimal(0)
        ratio = float(self._currentPrice / self._averageCost)
        return Decimal(str(math.log(ratio)))

    def returnContribution(self, portfolioValue: Decimal) -> Decimal:
        """Contribution to portfolio return = weight × return.
        
        Source: Elton Ch.5 (portfolio return = Σ w_i × r_i).
        Evidence: BR-02-benninga-ch08-Portfolio-001.
        """
        weight = self.weight(portfolioValue).value()
        return weight * self.simpleReturn()

    def riskContribution(self, portfolioValue: Decimal, covarianceWithPortfolio: Decimal, portfolioStdDev: Decimal) -> Decimal:
        """Contribution to portfolio risk (marginal risk contribution).
        
        Formula: MRC_i = (w_i × Cov(i, p)) / σ_p
        Source: Risk decomposition literature, Theory & Practice p.15.
        Evidence: BR-02-palomar-CVAR-001, CFM-B6-001.
        """
        weight = self.weight(portfolioValue).value()
        if portfolioStdDev == 0:
            return Decimal(0)
        return (weight * covarianceWithPortfolio) / portfolioStdDev

    def unrealizedPnlPercent(self) -> Decimal:
        """Unrealized PnL as percentage of cost basis."""
        cost_basis = self._quantity * self._averageCost
        if cost_basis == 0:
            return Decimal(0)
        return self.unrealizedPnl() / cost_basis

    def __repr__(self) -> str:
        return f"Position({self._positionId!r}, sec={self._securityId!r}, qty={self._quantity})"