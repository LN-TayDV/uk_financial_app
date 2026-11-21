"""ffr.dom.risk — DG-04 Risk Management (Core bounded context).

Design source: KB_DOMAIN_REDESIGN.md §2.5 (Elton Ch 11, López de Prado Ch 10-11,
Tsay Ch 7, Theory&Practice p.15). Status: DOMAIN_GAP → implemented 2026-11-14.

Knowledge Sources:
  - Tsay Ch.1-3, 7 (asset returns, ARMA, GARCH, VaR, EVT)
  - Palomar Ch.6, 11 (VaR, CVaR, Sharpe, IR, Max-DD, risk parity)
  - Chan Ch.8 (Kelly, Monte Carlo, CPPI, stop loss, Max-DD)
  - Elton Ch.11, 26 (VaR, performance measures: Sharpe, Treynor)
  - Theory & Practice p.15 (systematic/unsystematic)
  - Grinold & Kahn Ch.5-6 (Information Ratio, Fundamental Law)
  - López de Prado Ch.10-11 (alternative risk, risk parity, backtesting)
"""

from .risk_measure import RiskMeasure, RiskMeasureStatus
from .var import VaR
from .risk_decomposition import RiskDecomposition
from .risk_factor import RiskFactor, RiskFactorType
from .risk_limit import RiskLimit
from .risk_limit_type import RiskLimitType
from .risk_type import RiskType
from .var_method import VaRMethod
from .confidence_level import ConfidenceLevel

__all__ = [
    "RiskMeasure",
    "RiskMeasureStatus",
    "VaR",
    "RiskDecomposition",
    "RiskFactor",
    "RiskFactorType",
    "RiskLimit",
    "RiskLimitType",
    "RiskType",
    "VaRMethod",
    "ConfidenceLevel",
]