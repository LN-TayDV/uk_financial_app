"""ffr.dom.risk.RiskDecomposition — DG-04 entity.

Knowledge Sources:
  - Theory & Practice (2006) p.15
    * Systematic vs unsystematic risk decomposition
    * σ²_P = β²σ²_B + σ²_residual
  - Elton, Gruber, Brown, Goetzmann: MPT 9th Ed. (Ch. 11, 16)
    * Ch.11: VaR, risk decomposition
    * Ch.16: CAPM, systematic risk (β²σ²_M), unsystematic risk
  - Benninga: Financial Modeling, 4th Ed. (Ch. 9, 11)
    * Ch.9: SML, systematic risk
    * Ch.11: Black-Litterman, factor models
  - Palomar: Portfolio Optimization (Ch. 6, 11)
    * Ch.6: Risk metrics
    * Ch.11: Risk parity, factor risk contributions
  - López de Prado: Advances in Financial ML (Ch. 10-11)
    * Ch.10: Alternative risk, risk budgeting

Business Rules:
  BR-RD-01: totalRisk = systematicRisk + unsystematicRisk. [Theory&Practice p.15, INV-09]
  BR-RD-02: systematicRisk = β² × σ²_B (market variance). [Elton Ch.16, CAPM]
  BR-RD-03: unsystematicRisk = totalRisk - systematicRisk (residual). [Elton Ch.11]
  BR-RD-04: Factor contributions sum to systematicRisk. [Palomar Ch.11, López de Prado Ch.10]
  BR-RD-05: Multi-factor model: σ²_P = Σ β_k² × σ²_F_k + σ²_ε. [Elton Ch.13 APT, López de Prado]

Evidence References:
  - CFM-B6-001 (Systematic/Unsystematic)
  - BR-02-benninga-ch09-Efficient-003 (SML, systematic risk)
  - BR-02-benninga-ch11-BL-001 (implied, factor models)
  - BR-02-palomar-RISKPARITY-001 (risk parity, factor contributions)
  - BR-02-elton9-Leverage-001 (leverage/financial risk descriptors)
  - BR-03-portfolio-varcov-003 (validation of Proposition 3-5, SML, factor regressions)
"""
from __future__ import annotations

from decimal import Decimal
from typing import Optional


class RiskDecomposition:
    """Risk decomposition into systematic and unsystematic components (Theory&Practice p.15, Elton Ch.11,16)."""

    def __init__(
        self,
        decompositionId: str,
        portfolioId: str,
        asOfDate: str,
        totalRisk: Decimal | str | int | float,
        systematicRisk: Decimal | str | int | float,
        unsystematicRisk: Decimal | str | int | float,
        factorContributions: dict | None = None,
        portfolioBeta: Decimal | str | int | float | None = None,
        benchmarkVariance: Decimal | str | int | float | None = None,
    ) -> None:
        if not decompositionId or not str(decompositionId).strip():
            raise ValueError("decompositionId")
        self._decompositionId = str(decompositionId)
        self._portfolioId = str(portfolioId)
        self._asOfDate = str(asOfDate)
        self._totalRisk = Decimal(str(totalRisk))
        self._systematicRisk = Decimal(str(systematicRisk))
        self._unsystematicRisk = Decimal(str(unsystematicRisk))
        self._factorContributions = dict(factorContributions or {})
        self._portfolioBeta = None if portfolioBeta is None else Decimal(str(portfolioBeta))
        self._benchmarkVariance = None if benchmarkVariance is None else Decimal(str(benchmarkVariance))
        self.validate()

    @property
    def decompositionId(self) -> str:
        return self._decompositionId

    @property
    def portfolioId(self) -> str:
        return self._portfolioId

    @property
    def asOfDate(self) -> str:
        return self._asOfDate

    @property
    def totalRisk(self) -> Decimal:
        return self._totalRisk

    @property
    def systematicRisk(self) -> Decimal:
        return self._systematicRisk

    @property
    def unsystematicRisk(self) -> Decimal:
        return self._unsystematicRisk

    @property
    def factorContributions(self) -> dict:
        return dict(self._factorContributions)

    @property
    def portfolioBeta(self) -> Decimal | None:
        return self._portfolioBeta

    @property
    def benchmarkVariance(self) -> Decimal | None:
        return self._benchmarkVariance

    # --- calculations ---
    def calculateSystematicRisk(self) -> Decimal | None:
        """BR-RD-02: systematicRisk = β² × σ²_B.
        
        Source: Elton Ch.16 (CAPM), Theory&Practice p.15.
        Evidence: CFM-B6-001, BR-02-benninga-ch09-Efficient-003.
        """
        if self._portfolioBeta is None or self._benchmarkVariance is None:
            return None
        return (self._portfolioBeta ** 2) * self._benchmarkVariance

    def calculateUnsystematicRisk(self) -> Decimal:
        """BR-RD-03: unsystematicRisk = totalRisk - systematicRisk."""
        systematic = self.calculateSystematicRisk()
        if systematic is None:
            return self._unsystematicRisk  # fallback to stored
        return self._totalRisk - systematic

    def validateFactorContributions(self, tolerance: Decimal = Decimal("0.000001")) -> bool:
        """BR-RD-04: Factor contributions sum to systematicRisk."""
        if not self._factorContributions:
            return True
        total = sum(Decimal(str(v)) for v in self._factorContributions.values())
        systematic = self.calculateSystematicRisk() or self._systematicRisk
        return abs(total - systematic) <= tolerance

    def addFactorContribution(self, factorName: str, contribution: Decimal | str | int | float) -> None:
        """Add a factor risk contribution."""
        self._factorContributions[factorName] = Decimal(str(contribution))

    def validate(self) -> None:
        # BR-R03 / INV-09
        expected = self._systematicRisk + self._unsystematicRisk
        if abs(self._totalRisk - expected) > Decimal("0.000001"):
            raise ValueError(
                f"totalRisk phải = systematic + unsystematic (BR-R03): "
                f"{self._totalRisk} != {expected}"
            )
        if self._totalRisk < 0 or self._systematicRisk < 0 or self._unsystematicRisk < 0:
            raise ValueError("risk components không âm")

    def __repr__(self) -> str:
        return f"RiskDecomposition({self._decompositionId!r}, total={self._totalRisk})"