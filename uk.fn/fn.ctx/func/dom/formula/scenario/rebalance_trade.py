"""RebalanceTrade — one asset rebalance trade (#497), Java record port."""
from __future__ import annotations

from dataclasses import dataclass, replace
from decimal import Decimal


@dataclass(frozen=True, slots=True)
class RebalanceTrade:
    """Java record: assetIndex, currentWeight, targetWeight, weightChange, tradeAmount."""

    assetIndex: int
    currentWeight: Decimal
    targetWeight: Decimal
    weightChange: Decimal
    tradeAmount: Decimal

    @staticmethod
    def of(
        assetIndex: int,
        currentWeight: Decimal,
        targetWeight: Decimal,
        weightChange: Decimal,
        tradeAmount: Decimal,
    ) -> "RebalanceTrade":
        return RebalanceTrade(
            assetIndex, currentWeight, targetWeight, weightChange, tradeAmount
        )

    def absTradeAmount(self) -> Decimal:
        return abs(self.tradeAmount)

    def withTradeAmount(self, tradeAmount: Decimal) -> "RebalanceTrade":
        return replace(self, tradeAmount=tradeAmount)
