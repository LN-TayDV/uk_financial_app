"""Unit tests for ffr.dom.instrument (DG-02 Security / Instrument Master)."""
from __future__ import annotations

from decimal import Decimal

import pytest

from ffr.dom.instrument.asset_class import AssetClass
from ffr.dom.instrument.quote import Quote
from ffr.dom.instrument.security import Security
from ffr.dom.instrument.security_price import SecurityPrice
from ffr.dom.instrument.security_status import SecurityStatus


def _security() -> Security:
    return Security(
        securityId="sec-1",
        symbol="AAPL",
        name="Apple Inc.",
        assetClass=AssetClass.EQUITY,
        currency="USD",
        exchange="NASDAQ",
    )


def test_security_requires_asset_class():
    with pytest.raises(ValueError):
        Security("sec-1", "AAPL", "Apple", "EQUITY", "USD")  # type: ignore[arg-type]


def test_record_price_and_latest():
    sec = _security()
    sec.recordPrice(SecurityPrice("p-1", "sec-1", "2026-06-01", close=Decimal(190), high=Decimal(195), low=Decimal(188)))
    sec.recordPrice(SecurityPrice("p-2", "sec-1", "2026-06-02", close=Decimal(192), high=Decimal(196), low=Decimal(190)))
    latest = sec.latestPrice()
    assert latest is not None
    assert latest.asOfDate == "2026-06-02"
    assert latest.close == Decimal(192)


def test_record_price_rejected_when_suspended():
    sec = _security()
    sec.suspend()
    with pytest.raises(ValueError):
        sec.recordPrice(SecurityPrice("p-1", "sec-1", "2026-06-01", close=Decimal(190)))


def test_security_price_negative_close_rejected():
    with pytest.raises(ValueError):
        SecurityPrice("p-1", "sec-1", "2026-06-01", close=Decimal(-1))


def test_quote_spread():
    q = Quote(bid=Decimal(100), ask=Decimal(101))
    assert q.spread() == Decimal(1)
    with pytest.raises(ValueError):
        Quote(bid=Decimal(101), ask=Decimal(100))  # ask < bid


def test_lifecycle_suspend_reactivate_delist():
    sec = _security()
    sec.suspend()
    assert sec.status is SecurityStatus.SUSPENDED
    sec.reactivate()
    assert sec.status is SecurityStatus.ACTIVE
    sec.delist()
    assert sec.status is SecurityStatus.DELISTED
    with pytest.raises(ValueError):
        sec.reactivate()  # DELISTED cannot reactivate