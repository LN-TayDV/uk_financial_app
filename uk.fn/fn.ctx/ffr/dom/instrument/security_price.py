"""ffr.dom.instrument.SecurityPrice — DG-02 entity within the Security aggregate."""
from __future__ import annotations

from decimal import Decimal


class SecurityPrice:
    """A daily price bar for a Security (DG-02). BR-I02: close >= 0."""

    def __init__(
        self,
        priceId: str,
        securityId: str,
        asOfDate: str,
        close: Decimal | str | int | float,
        open: Decimal | str | int | float | None = None,
        high: Decimal | str | int | float | None = None,
        low: Decimal | str | int | float | None = None,
        adjustedClose: Decimal | str | int | float | None = None,
        volume: Decimal | str | int | float | None = None,
        source: str | None = None,
    ) -> None:
        if not priceId or not str(priceId).strip():
            raise ValueError("priceId")
        self._priceId = str(priceId)
        self._securityId = str(securityId)
        self._asOfDate = str(asOfDate)
        self._close = Decimal(str(close))
        self._open = None if open is None else Decimal(str(open))
        self._high = None if high is None else Decimal(str(high))
        self._low = None if low is None else Decimal(str(low))
        self._adjustedClose = None if adjustedClose is None else Decimal(str(adjustedClose))
        self._volume = None if volume is None else Decimal(str(volume))
        self._source = source
        self.validate()

    @property
    def priceId(self) -> str:
        return self._priceId

    @property
    def securityId(self) -> str:
        return self._securityId

    @property
    def asOfDate(self) -> str:
        return self._asOfDate

    @property
    def close(self) -> Decimal:
        return self._close

    @property
    def open(self) -> Decimal | None:
        return self._open

    @property
    def high(self) -> Decimal | None:
        return self._high

    @property
    def low(self) -> Decimal | None:
        return self._low

    @property
    def adjustedClose(self) -> Decimal | None:
        return self._adjustedClose

    @property
    def volume(self) -> Decimal | None:
        return self._volume

    @property
    def source(self) -> str | None:
        return self._source

    def validate(self) -> None:
        if self._close < 0:
            raise ValueError(f"close không âm (BR-I02): {self._close}")
        if self._high is not None and self._low is not None and self._high < self._low:
            raise ValueError("high phải >= low")

    def __repr__(self) -> str:
        return f"SecurityPrice({self._priceId!r}, {self._asOfDate!r}, close={self._close})"