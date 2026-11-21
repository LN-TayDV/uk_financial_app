"""Unit tests for ffr.dom.portfolio (DG-01 Portfolio Management)."""
from __future__ import annotations

from decimal import Decimal

import pytest

from ffr.dom.portfolio.benchmark import Benchmark, BenchmarkType
from ffr.dom.portfolio.holding import Holding
from ffr.dom.portfolio.portfolio import Portfolio
from ffr.dom.portfolio.portfolio_optimization import (
    OptimizationMethod,
    PortfolioOptimization,
    OptimizationStatus,
)
from ffr.dom.portfolio.portfolio_snapshot import PortfolioSnapshot
from ffr.dom.portfolio.portfolio_status import PortfolioStatus
from ffr.dom.portfolio.position import Position
from ffr.dom.portfolio.weight import Weight


def _portfolio() -> Portfolio:
    return Portfolio(
        portfolioId="pf-1",
        userId="u-1",
        name="Growth",
        baseCurrency="USD",
        inceptionDate="2026-01-01",
        cash=Decimal(1000),
    )


def test_weight_bounds():
    assert Weight("0.5").value() == Decimal("0.5")
    with pytest.raises(ValueError):
        Weight("1.5")
    with pytest.raises(ValueError):
        Weight("-0.1")


def test_position_market_value_and_pnl():
    pos = Position("pos-1", "sec-1", Decimal(10), Decimal(100), Decimal(120))
    assert pos.marketValue() == Decimal(1200)
    assert pos.unrealizedPnl() == Decimal(200)
    assert pos.weight(Decimal(1200)).value() == Decimal(1)


def test_position_negative_quantity_rejected():
    with pytest.raises(ValueError):
        Position("pos-1", "sec-1", Decimal(-1), Decimal(100), Decimal(120))


def test_portfolio_total_value_and_weights():
    pf = _portfolio()
    pf.addPosition(Position("pos-1", "sec-1", Decimal(10), Decimal(100), Decimal(120)))
    pf.addPosition(Position("pos-2", "sec-2", Decimal(5), Decimal(50), Decimal(80)))
    assert pf.investedValue() == Decimal(1200 + 400)
    assert pf.totalValue() == Decimal(1600 + 1000)
    assert pf.checkWeightsBalanced() is True


def test_add_position_only_in_draft():
    pf = _portfolio()
    pf.addPosition(Position("pos-1", "sec-1", Decimal(1), Decimal(10), Decimal(10)))
    pf.activate()
    with pytest.raises(ValueError):
        pf.addPosition(Position("pos-2", "sec-2", Decimal(1), Decimal(10), Decimal(10)))


def test_lifecycle_transitions():
    pf = _portfolio()
    pf.activate()
    assert pf.status is PortfolioStatus.ACTIVE
    pf.archive()
    assert pf.status is PortfolioStatus.ARCHIVED
    pf.close()
    assert pf.status is PortfolioStatus.CLOSED


def test_update_price_rejected_when_archived():
    pf = _portfolio()
    pf.addPosition(Position("pos-1", "sec-1", Decimal(1), Decimal(10), Decimal(10)))
    pf.activate()
    pf.archive()
    with pytest.raises(ValueError):
        pf.updatePrice("pos-1", Decimal(20))


def test_benchmark_and_snapshot_and_optimization():
    b = Benchmark("b-1", "SPX", "S&P 500", BenchmarkType.MARKET_INDEX)
    assert b.type is BenchmarkType.MARKET_INDEX

    snap = PortfolioSnapshot("s-1", "pf-1", "2026-06-30", Decimal(2000), Decimal(1000), Decimal(1000), Decimal("0.1"))
    assert snap.totalValue == Decimal(2000)

    opt = PortfolioOptimization("o-1", "pf-1", OptimizationMethod.MAX_SHARPE)
    assert opt.status is OptimizationStatus.RUNNING
    opt.complete({"sec-1": "0.6", "sec-2": "0.4"})
    assert opt.status is OptimizationStatus.COMPLETED
    assert opt.resultWeights["sec-1"] == "0.6"


def test_holding_read_model():
    h = Holding("sec-1", "AAPL", "Apple", "EQUITY", Decimal(10), Decimal(1200), Decimal("0.6"), Decimal(1000))
    assert h.marketValue == Decimal(1200)
    assert h.weight == Decimal("0.6")