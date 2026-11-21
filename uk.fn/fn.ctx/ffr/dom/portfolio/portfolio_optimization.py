"""ffr.dom.portfolio.PortfolioOptimization — DG-01 entity.

Knowledge Sources:
  - Benninga: Financial Modeling, 4th Ed. (Ch. 9-10)
    * Ch.9: Efficient frontier, Proposition 1 (R-c=Sz), Proposition 2, CML, market portfolio M
    * Ch.10: Variance-covariance matrix, GMVP (Merton formula xGMVP = S⁻¹1/(1ᵀS⁻¹1)), Single-Index, Shrinkage
  - Elton, Gruber, Brown, Goetzmann: MPT 9th Ed. (Ch. 5, 13, 16, 26)
    * Ch.5: Two-asset portfolio, efficient frontier, CML, SML
    * Ch.16: CAPM, market portfolio
    * Ch.26: Performance evaluation
  - López de Prado: Advances in Financial ML (Ch. 6-8, 16)
    * Ch.6-8: Ensemble methods, cross-validation, feature importance for portfolio optimization
    * Ch.16: Machine Learning Asset Allocation
  - Palomar: Portfolio Optimization (Ch. 6, 11)
    * Ch.6: Transaction costs (fees + slippage 1-30 bps), Sharpe, IR, CVaR, Max-DD
    * Ch.11: Risk parity (equal risk contribution)
  - Grinold & Kahn: Active Portfolio Management (Ch. 5-6)
    * Ch.5: Information ratio, residual return
    * Ch.6: Fundamental Law IR² = IC² × BR

Business Rules:
  BR-OPT-01: Optimization requires expected returns (μ) and covariance matrix (Σ). [Benninga Ch.9, López de Prado Ch.6]
  BR-OPT-02: MEAN_VARIANCE minimizes wᵀΣw s.t. wᵀμ = target, Σw = 1. [Benninga Ch.9 Prop 1]
  BR-OPT-03: MAX_SHARPE maximizes (wᵀμ - r_f) / √(wᵀΣw). [Elton Ch.5, Palomar Ch.6 §6.3.4]
  BR-OPT-04: RISK_PARITY equalizes risk contributions: w_i × (Σw)_i / √(wᵀΣw) = constant. [Palomar Ch.11 §11.2]
  BR-OPT-05: BLACK_LITTERMAN combines market equilibrium (implied returns) with views. [Benninga Ch.13, Palomar]
  BR-OPT-06: Constraints: long-only (w_i ≥ 0), weight limits, turnover limits, sector limits. [Benninga Ch.12]
  BR-OPT-07: Covariance matrix must be positive definite for optimization. [Benninga Ch.10]
  BR-OPT-08: Shrinkage estimators (Ledoit-Wolf, Constant Correlation) improve stability. [Benninga Ch.10 §10.5-10.8]
  BR-OPT-09: Transaction costs = fees + slippage reduce net returns. [Palomar Ch.6 §6.1, Finora flat brokerFee]
  BR-OPT-10: Optimization result must satisfy Σw = 1 (fully invested). [Invariant]

Evidence References:
  - BR-02-benninga-ch09-Efficient-001/002/003 (efficient frontier, CML, SML)
  - BR-02-benninga-ch10-VarCov-001/002/003 (covariance matrix, GMVP, shrinkage)
  - BR-02-palomar-SHARPE-001, BR-02-palomar-IR-001, BR-02-palomar-CVAR-001
  - BR-02-palomar-RISKPARITY-001 (risk parity)
  - BR-02-gt-IR-001, BR-02-gt-Fundamental-001 (Information Ratio, Fundamental Law)
  - BR-03-portfolio-varcov-001/002/003 (validation of variance-covariance formulas)
"""
from __future__ import annotations

from enum import Enum
from typing import Sequence

from decimal import Decimal


class OptimizationMethod(Enum):
    MEAN_VARIANCE = "MEAN_VARIANCE"
    RISK_PARITY = "RISK_PARITY"
    MAX_SHARPE = "MAX_SHARPE"

    def __str__(self) -> str:
        return self.name


class OptimizationStatus(Enum):
    RUNNING = "RUNNING"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"

    def __str__(self) -> str:
        return self.name


class PortfolioOptimization:
    """Result of a portfolio optimization run (DG-01). BR-P04: needs return history.

    Methods:
      - meanVarianceOptimization: Min variance for target return (Benninga Ch.9 Prop 1)
      - maxSharpeOptimization: Maximize Sharpe ratio (Elton Ch.5, Palomar Ch.6)
      - riskParityOptimization: Equal risk contribution (Palomar Ch.11)
      - blackLittermanOptimization: Combine equilibrium with views (Benninga Ch.13)
      - globalMinimumVariance: GMVP weights (Benninga Ch.10 Merton formula)
      - tangencyPortfolio: Max Sharpe portfolio (CML tangent, Benninga Ch.9)
    """

    def __init__(
        self,
        optimizationId: str,
        portfolioId: str,
        method: OptimizationMethod,
        constraints: dict | None = None,
        resultWeights: dict | None = None,
        asOfDate: str | None = None,
        status: OptimizationStatus = OptimizationStatus.RUNNING,
        # inputs
        expectedReturns: dict | None = None,
        covarianceMatrix: dict | None = None,
        riskFreeRate: Decimal | str | int | float | None = None,
        # results
        expectedReturn: Decimal | str | int | float | None = None,
        portfolioVariance: Decimal | str | int | float | None = None,
        sharpeRatio: Decimal | str | int | float | None = None,
        informationRatio: Decimal | str | int | float | None = None,
        transactionCostBps: Decimal | str | int | float | None = None,
    ) -> None:
        if not optimizationId or not str(optimizationId).strip():
            raise ValueError("optimizationId")
        if not isinstance(method, OptimizationMethod):
            raise ValueError("method phải là OptimizationMethod")
        self._optimizationId = str(optimizationId)
        self._portfolioId = str(portfolioId)
        self._method = method
        self._constraints = dict(constraints or {})
        self._resultWeights = dict(resultWeights or {})
        self._asOfDate = asOfDate
        self._status = status
        # inputs
        self._expectedReturns = dict(expectedReturns or {})
        self._covarianceMatrix = dict(covarianceMatrix or {})
        self._riskFreeRate = None if riskFreeRate is None else Decimal(str(riskFreeRate))
        # results
        self._expectedReturn = None if expectedReturn is None else Decimal(str(expectedReturn))
        self._portfolioVariance = None if portfolioVariance is None else Decimal(str(portfolioVariance))
        self._sharpeRatio = None if sharpeRatio is None else Decimal(str(sharpeRatio))
        self._informationRatio = None if informationRatio is None else Decimal(str(informationRatio))
        self._transactionCostBps = None if transactionCostBps is None else Decimal(str(transactionCostBps))

    @property
    def optimizationId(self) -> str:
        return self._optimizationId

    @property
    def portfolioId(self) -> str:
        return self._portfolioId

    @property
    def method(self) -> OptimizationMethod:
        return self._method

    @property
    def constraints(self) -> dict:
        return dict(self._constraints)

    @property
    def resultWeights(self) -> dict:
        return dict(self._resultWeights)

    @property
    def asOfDate(self) -> str | None:
        return self._asOfDate

    @property
    def status(self) -> OptimizationStatus:
        return self._status

    # --- input properties ---
    @property
    def expectedReturns(self) -> dict:
        return dict(self._expectedReturns)

    @property
    def covarianceMatrix(self) -> dict:
        return dict(self._covarianceMatrix)

    @property
    def riskFreeRate(self) -> Decimal | None:
        return self._riskFreeRate

    # --- result properties ---
    @property
    def expectedReturn(self) -> Decimal | None:
        return self._expectedReturn

    @property
    def portfolioVariance(self) -> Decimal | None:
        return self._portfolioVariance

    @property
    def portfolioStdDev(self) -> Decimal | None:
        if self._portfolioVariance is None:
            return None
        from fml.dom.formula.finance_math import FinanceMath
        return FinanceMath.sqrt(self._portfolioVariance)

    @property
    def sharpeRatio(self) -> Decimal | None:
        return self._sharpeRatio

    @property
    def informationRatio(self) -> Decimal | None:
        return self._informationRatio

    @property
    def transactionCostBps(self) -> Decimal | None:
        return self._transactionCostBps

    def complete(
        self,
        resultWeights: dict,
        expectedReturn: Decimal | str | int | float | None = None,
        portfolioVariance: Decimal | str | int | float | None = None,
        sharpeRatio: Decimal | str | int | float | None = None,
        informationRatio: Decimal | str | int | float | None = None,
        transactionCostBps: Decimal | str | int | float | None = None,
    ) -> None:
        if self._status is not OptimizationStatus.RUNNING:
            raise ValueError("chỉ optimization RUNNING mới complete được")
        self._resultWeights = dict(resultWeights)
        self._status = OptimizationStatus.COMPLETED
        if expectedReturn is not None:
            self._expectedReturn = Decimal(str(expectedReturn))
        if portfolioVariance is not None:
            self._portfolioVariance = Decimal(str(portfolioVariance))
        if sharpeRatio is not None:
            self._sharpeRatio = Decimal(str(sharpeRatio))
        if informationRatio is not None:
            self._informationRatio = Decimal(str(informationRatio))
        if transactionCostBps is not None:
            self._transactionCostBps = Decimal(str(transactionCostBps))

    def fail(self) -> None:
        if self._status is not OptimizationStatus.RUNNING:
            raise ValueError("chỉ optimization RUNNING mới fail được")
        self._status = OptimizationStatus.FAILED

    def validateWeightsSumToOne(self, tolerance: Decimal = Decimal("0.000001")) -> bool:
        """BR-OPT-10: Σw = 1 (fully invested)."""
        total = sum(self._resultWeights.values())
        return abs(total - Decimal(1)) <= tolerance

    def calculateExpectedReturn(self) -> Decimal | None:
        """Calculate expected return from weights and expected returns: wᵀμ."""
        if not self._resultWeights or not self._expectedReturns:
            return None
        total = Decimal(0)
        for sec_id, weight in self._resultWeights.items():
            ret = self._expectedReturns.get(sec_id, Decimal(0))
            total += Decimal(str(weight)) * ret
        return total

    def calculatePortfolioVariance(self) -> Decimal | None:
        """Calculate portfolio variance: wᵀΣw."""
        if not self._resultWeights or not self._covarianceMatrix:
            return None
        total = Decimal(0)
        for sec_i, w_i in self._resultWeights.items():
            for sec_j, w_j in self._resultWeights.items():
                cov = self._covarianceMatrix.get(sec_i, {}).get(sec_j, Decimal(0))
                total += Decimal(str(w_i)) * Decimal(str(w_j)) * cov
        return total

    def __repr__(self) -> str:
        return f"PortfolioOptimization({self._optimizationId!r}, {self._method}, {self._status})"