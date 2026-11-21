"""ffr.dom.risk.RiskFactor — DG-04 entity.

Knowledge Sources:
  - Elton, Gruber, Brown, Goetzmann: MPT 9th Ed. (Ch. 13, 16)
    * Ch.13: APT (Arbitrage Pricing Theory) multifactor models
    * Ch.16: CAPM single-factor, SML
  - Benninga: Financial Modeling, 4th Ed. (Ch. 11)
    * Ch.11: Black-Litterman, factor models
  - Palomar: Portfolio Optimization (Ch. 6, 11)
    * Ch.6: Factor risk contributions
    * Ch.11: Risk parity, factor-based allocation
  - López de Prado: Advances in Financial ML (Ch. 10-11)
    * Ch.10: Alternative risk, hierarchical risk parity, factor investing
    * Ch.11: Backtesting factor models
  - Theory & Practice (2006) p.15
    * Systematic/unsystematic, factor decomposition

Business Rules:
  BR-RF-01: Factor types: MARKET, SECTOR, STYLE, FX, CREDIT. [Elton Ch.13 APT]
  BR-RF-02: Factor contribution = exposure × factor risk. [Palomar Ch.11, López de Prado Ch.10]
  BR-RF-03: Systematic risk = Σ (exposure_k × factor_risk_k). [Elton Ch.13]
  BR-RF-04: Factor covariance matrix for multi-factor risk. [Elton Ch.13, Benninga Ch.11]

Evidence References:
  - BR-02-benninga-ch11-BL-001 (factor models, implied)
  - BR-02-palomar-RISKPARITY-001 (risk parity, factor contributions)
  - BR-02-elton9-SemiVar-001 (APT reference)
  - CFM-B6-001 (Systematic/Unsystematic)
"""
from __future__ import annotations

from decimal import Decimal
from enum import Enum


class RiskFactorType(Enum):
    MARKET = "MARKET"
    SECTOR = "SECTOR"
    STYLE = "STYLE"
    FX = "FX"
    CREDIT = "CREDIT"

    def __str__(self) -> str:
        return self.name


class RiskFactor:
    """Risk factor for multi-factor risk decomposition (Elton APT, Palomar, López de Prado)."""

    def __init__(
        self,
        factorId: str,
        name: str,
        type: RiskFactorType,
        exposure: Decimal | str | int | float = 0,
        contribution: Decimal | str | int | float = 0,
        factorVariance: Decimal | str | int | float | None = None,
        factorCovariances: dict | None = None,
    ) -> None:
        if not factorId or not str(factorId).strip():
            raise ValueError("factorId")
        if not isinstance(type, RiskFactorType):
            raise ValueError("type phải là RiskFactorType")
        self._factorId = str(factorId)
        self._name = str(name)
        self._type = type
        self._exposure = Decimal(str(exposure))
        self._contribution = Decimal(str(contribution))
        self._factorVariance = None if factorVariance is None else Decimal(str(factorVariance))
        self._factorCovariances = dict(factorCovariances or {})

    @property
    def factorId(self) -> str:
        return self._factorId

    @property
    def name(self) -> str:
        return self._name

    @property
    def type(self) -> RiskFactorType:
        return self._type

    @property
    def exposure(self) -> Decimal:
        return self._exposure

    @property
    def contribution(self) -> Decimal:
        return self._contribution

    @property
    def factorVariance(self) -> Decimal | None:
        return self._factorVariance

    @property
    def factorCovariances(self) -> dict:
        return dict(self._factorCovariances)

    # --- calculations ---
    def factorRiskContribution(self) -> Decimal:
        """BR-RF-02: Factor contribution = exposure × factor risk (std dev).
        
        Source: Palomar Ch.11, López de Prado Ch.10.
        """
        if self._factorVariance is None:
            return self._contribution
        from fml.dom.formula.finance_math import FinanceMath
        factor_std = FinanceMath.sqrt(self._factorVariance)
        return self._exposure * factor_std

    def covarianceWithFactor(self, otherFactorId: str) -> Decimal:
        """Covariance with another factor."""
        return self._factorCovariances.get(otherFactorId, Decimal(0))

    def __repr__(self) -> str:
        return f"RiskFactor({self._factorId!r}, {self._name!r}, {self._type})"