"""ffr.dom.instrument.Quote — DG-02 value object (Harris Ch 14 bid/ask spread)."""
from __future__ import annotations

from decimal import Decimal


class Quote:
    """Top-of-book quote. BR-I03: spread = ask - bid >= 0."""

    def __init__(
        self,
        bid: Decimal | str | int | float,
        ask: Decimal | str | int | float,
        bidSize: Decimal | str | int | float = 0,
        askSize: Decimal | str | int | float = 0,
        timestamp: str | None = None,
    ) -> None:
        self._bid = Decimal(str(bid))
        self._ask = Decimal(str(ask))
        self._bidSize = Decimal(str(bidSize))
        self._askSize = Decimal(str(askSize))
        self._timestamp = timestamp
        self.validate()

    @property
    def bid(self) -> Decimal:
        return self._bid

    @property
    def ask(self) -> Decimal:
        return self._ask

    @property
    def bidSize(self) -> Decimal:
        return self._bidSize

    @property
    def askSize(self) -> Decimal:
        return self._askSize

    @property
    def timestamp(self) -> str | None:
        return self._timestamp

    def spread(self) -> Decimal:
        return self._ask - self._bid

    def validate(self) -> None:
        if self._bid < 0 or self._ask < 0:
            raise ValueError("bid/ask không âm")
        if self._ask < self._bid:
            raise ValueError(f"ask phải >= bid (BR-I03): ask={self._ask} bid={self._bid}")
        if self._bidSize < 0 or self._askSize < 0:
            raise ValueError("size không âm")

    def __repr__(self) -> str:
        return f"Quote(bid={self._bid}, ask={self._ask})"