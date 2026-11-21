"""ffr.dom.portfolio — DG-01 Portfolio Management (Core bounded context).

Design source: KB_DOMAIN_REDESIGN.md §2.1 (Elton Ch 4-9, López de Prado Ch 6-11,
Chan Ch 1-8, Khononov Ch 1-3). Status: DOMAIN_GAP → implemented 2026-11-14.

Knowledge Sources:
  - Elton Ch.4-6, 13, 16, 26 (portfolio theory, CAPM, performance)
  - Benninga Ch.8-10 (portfolio models, efficient frontier, covariance)
  - Palomar Ch.6, 11 (optimization, risk parity, transaction costs)
  - Grinold & Kahn Ch.5-6 (Information Ratio, Fundamental Law)
  - Theory & Practice p.15 (systematic/unsystematic)
"""

from .portfolio import Portfolio
from .position import Position
from .portfolio_optimization import PortfolioOptimization, OptimizationMethod, OptimizationStatus
from .benchmark import Benchmark, BenchmarkType
from .portfolio_snapshot import PortfolioSnapshot
from .weight import Weight
from .portfolio_status import PortfolioStatus

__all__ = [
    "Portfolio",
    "Position",
    "PortfolioOptimization",
    "OptimizationMethod",
    "OptimizationStatus",
    "Benchmark",
    "BenchmarkType",
    "PortfolioSnapshot",
    "Weight",
    "PortfolioStatus",
]