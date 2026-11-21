"""ffr.dom.portfolio.Holding — DG-01 read-side value object (M-10 Holding/Position)."""
from __future__ import annotations

from decimal import Decimal


class Holding:
    """Flattened read model of a Position enriched with Security metadata.

    Resolves M-10 synonymy: Holding is the read projection, Position is the
    write-side entity inside the Portfolio aggregate.
    """

    def __init__(
        self,
        securityId: str,
        ticker: str,
        name: str,
        assetClass: str,
        quantity: Decimal | str | int | float,
        marketValue: Decimal | str | int | float,
        weight: Decimal | str | int | float,
        costBasis: Decimal | str | int | float,
    ) -> None:
        self._securityId = str(securityId)
        self._ticker = str(ticker)
        self._name = str(name)
        self._assetClass = str(assetClass)
        self._quantity = Decimal(str(quantity))
        self._marketValue = Decimal(str(marketValue))
        self._weight = Decimal(str(weight))
        self._costBasis = Decimal(str(costBasis))

    @property
    def securityId(self) -> str:
        return self._securityId

    @property
    def ticker(self) -> str:
        return self._ticker

    @property
    def name(self) -> str:
        return self._name

    @property
    def assetClass(self) -> str:
        return self._assetClass

    @property
    def quantity(self) -> Decimal:
        return self._quantity

    @property
    def marketValue(self) -> Decimal:
        return self._marketValue

    @property
    def weight(self) -> Decimal:
        return self._weight

    @property
    def costBasis(self) -> Decimal:
        return self._costBasis

    def __repr__(self) -> str:
        return f"Holding({self._ticker!r}, qty={self._quantity}, mv={self._marketValue})"