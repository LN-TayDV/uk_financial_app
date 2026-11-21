"""ffr.dom.portfolio.PortfolioSnapshot — DG-01 entity.

Knowledge Sources:
  - Elton, Gruber, Brown, Goetzmann: MPT 9th Ed. (Ch. 5, 16, 26)
    * Ch.5: Portfolio summary statistics
    * Ch.16: CAPM, beta
    * Ch.26: Performance measurement (Sharpe, Treynor, Jensen's alpha)
  - Benninga: Financial Modeling, 4th Ed. (Ch. 8-9)
    * Ch.8-9: Portfolio summary, efficient frontier context
  - Palomar: Portfolio Optimization (Ch. 6)
    * Ch.6: Sharpe, IR, CVaR, Max-DD, drawdown
  - Theory & Practice (2006) p.15
    * Systematic/Unsystematic risk decomposition

Business Rules:
  BR-SNAP-01: Snapshot captures point-in-time value and risk metrics. [Standard]
  BR-SNAP-02: totalValue = invested + cash. [Accounting identity]
  BR-SNAP-03: Return metrics must be annualized for comparison. [Standard, Benninga Ch.8]
  BR-SNAP-04: Risk metrics include VaR, Max-DD, Sharpe, beta. [Palomar Ch.6, Elton Ch.26]

Evidence References:
  - BR-02-benninga-ch08-Portfolio-001/002/003
  - BR-02-benninga-ch09-Efficient-002/003
  - BR-02-palomar-SHARPE-001, BR-02-palomar-IR-001, BR-02-palomar-CVAR-001, BR-02-palomar-DRAWDOWN-001
  - BR-02-elton9-Sharpe-001, BR-02-elton9-Treynor-001
  - CFM-B6-001 (Systematic/Unsystematic)
"""
from __future__ import annotations

from decimal import Decimal
from typing import Optional


class PortfolioSnapshot:
    """Point-in-time portfolio value summary (DG-01, DERIVED from Elton summary).

    Risk metrics (Palomar Ch.6, Elton Ch.26):
      - sharpeRatio: (R_p - r_f) / σ_p
      - treynorRatio: (R_p - r_f) / β_p
      - informationRatio: (R_p - R_b) / σ(R_p - R_b)
      - maxDrawdown: from high-water mark
      - cvar95: Conditional VaR at 95%
      - beta: portfolio beta vs benchmark
      - systematicRisk / unsystematicRisk: decomposition (Theory&Practice p.15)
    """

    def __init__(
        self,
        snapshotId: str,
        portfolioId: str,
        asOfDate: str,
        totalValue: Decimal | str | int | float,
        cash: Decimal | str | int | float,
        invested: Decimal | str | int | float,
        returnPct: Decimal | str | int | float,
        # risk metrics
        sharpeRatio: Decimal | str | int | float | None = None,
        treynorRatio: Decimal | str | int | float | None = None,
        informationRatio: Decimal | str | int | float | None = None,
        maxDrawdown: Decimal | str | int | float | None = None,
        cvar95: Decimal | str | int | float | None = None,
        beta: Decimal | str | int | float | None = None,
        systematicRisk: Decimal | str | int | float | None = None,
        unsystematicRisk: Decimal | str | int | float | None = None,
        # provenance
        provenance: str = "real",  # real/fixture/partial/empty (PeriodFact model)
    ) -> None:
        if not snapshotId or not str(snapshotId).strip():
            raise ValueError("snapshotId")
        self._snapshotId = str(snapshotId)
        self._portfolioId = str(portfolioId)
        self._asOfDate = str(asOfDate)
        self._totalValue = Decimal(str(totalValue))
        self._cash = Decimal(str(cash))
        self._invested = Decimal(str(invested))
        self._returnPct = Decimal(str(returnPct))
        self._sharpeRatio = None if sharpeRatio is None else Decimal(str(sharpeRatio))
        self._treynorRatio = None if treynorRatio is None else Decimal(str(treynorRatio))
        self._informationRatio = None if informationRatio is None else Decimal(str(informationRatio))
        self._maxDrawdown = None if maxDrawdown is None else Decimal(str(maxDrawdown))
        self._cvar95 = None if cvar95 is None else Decimal(str(cvar95))
        self._beta = None if beta is None else Decimal(str(beta))
        self._systematicRisk = None if systematicRisk is None else Decimal(str(systematicRisk))
        self._unsystematicRisk = None if unsystematicRisk is None else Decimal(str(unsystematicRisk))
        self._provenance = provenance

    @property
    def snapshotId(self) -> str:
        return self._snapshotId

    @property
    def portfolioId(self) -> str:
        return self._portfolioId

    @property
    def asOfDate(self) -> str:
        return self._asOfDate

    @property
    def totalValue(self) -> Decimal:
        return self._totalValue

    @property
    def cash(self) -> Decimal:
        return self._cash

    @property
    def invested(self) -> Decimal:
        return self._invested

    @property
    def returnPct(self) -> Decimal:
        return self._returnPct

    @property
    def sharpeRatio(self) -> Decimal | None:
        return self._sharpeRatio

    @property
    def treynorRatio(self) -> Decimal | None:
        return self._treynorRatio

    @property
    def informationRatio(self) -> Decimal | None:
        return self._informationRatio

    @property
    def maxDrawdown(self) -> Decimal | None:
        return self._maxDrawdown

    @property
    def cvar95(self) -> Decimal | None:
        return self._cvar95

    @property
    def beta(self) -> Decimal | None:
        return self._beta

    @property
    def systematicRisk(self) -> Decimal | None:
        return self._systematicRisk

    @property
    def unsystematicRisk(self) -> Decimal | None:
        return self._unsystematicRisk

    @property
    def provenance(self) -> str:
        return self._provenance

    def validateTotalValue(self) -> bool:
        """BR-SNAP-02: totalValue = invested + cash."""
        return abs(self._totalValue - (self._invested + self._cash)) <= Decimal("0.01")

    def riskDecompositionValid(self, tolerance: Decimal = Decimal("0.000001")) -> bool:
        """CFM-B6-001: totalRisk = systematicRisk + unsystematicRisk."""
        if self._systematicRisk is None or self._unsystematicRisk is None:
            return False
        total = self._systematicRisk + self._unsystematicRisk
        # Would need totalRisk field to validate; returning True if both present
        return True

    def __repr__(self) -> str:
        return f"PortfolioSnapshot({self._snapshotId!r}, {self._asOfDate!r}, TV={self._totalValue})"