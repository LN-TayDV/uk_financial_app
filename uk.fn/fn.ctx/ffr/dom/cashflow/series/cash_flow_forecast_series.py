"""CashFlowForecastSeries — Java path parity."""
from __future__ import annotations

from dataclasses import dataclass

from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.series.cash_flow_category import CashFlowCategory
from ffr.dom.cashflow.series.cash_flow_direction import CashFlowDirection
from ffr.dom.cashflow.series.cash_flow_period_key import CashFlowPeriodKey
from ffr.dom.cashflow.series.cash_flow_series_entry import CashFlowSeriesEntry
from ffr.dom.cashflow.series.cash_flow_series_granularity import (
    CashFlowSeriesGranularity,
)
from nts.arc.layer.dom import AggregateRoot


@dataclass(frozen=True, slots=True)
class PeriodBalance:
    period_key: CashFlowPeriodKey
    net_change: CashFlowAmount
    balance: CashFlowAmount


class CashFlowForecastSeries(AggregateRoot[str]):
    def __init__(
        self,
        granularity: CashFlowSeriesGranularity,
        entries: list[CashFlowSeriesEntry],
    ) -> None:
        AggregateRoot.__init__(self)
        for entry in entries:
            if entry.period_key.granularity() != granularity:
                raise ValueError(
                    f"entry granularity {entry.period_key.granularity()} "
                    f"khác aggregate {granularity}"
                )
        self.id = granularity.name
        self._granularity = granularity
        self._entries = tuple(entries)

    def granularity(self) -> CashFlowSeriesGranularity:
        return self._granularity

    def entries(self) -> list[CashFlowSeriesEntry]:
        return list(self._entries)

    def totalByDirection(
        self, period_key: CashFlowPeriodKey, direction: CashFlowDirection
    ) -> CashFlowAmount:
        total = CashFlowAmount.ZERO
        for entry in self._entries:
            if entry.period_key == period_key and entry.category.direction() == direction:
                total = total.add(entry.amount)
        return total

    def netChange(self, period_key: CashFlowPeriodKey) -> CashFlowAmount:
        return self.totalByDirection(period_key, CashFlowDirection.INFLOW).subtract(
            self.totalByDirection(period_key, CashFlowDirection.OUTFLOW)
        )

    def periodKeys(self) -> list[CashFlowPeriodKey]:
        seen: list[CashFlowPeriodKey] = []
        for entry in self._entries:
            if entry.period_key not in seen:
                seen.append(entry.period_key)
        return sorted(seen)

    def runningBalances(self, opening_balance: CashFlowAmount) -> list[PeriodBalance]:
        result: list[PeriodBalance] = []
        balance = opening_balance
        for key in self.periodKeys():
            net = self.netChange(key)
            balance = balance.add(net)
            result.append(PeriodBalance(key, net, balance))
        return result

    def rollUp(self, target: CashFlowSeriesGranularity) -> CashFlowForecastSeries:
        order = list(CashFlowSeriesGranularity)
        if order.index(target) < order.index(self._granularity):
            raise ValueError(
                f"Không rollUp ngược từ {self._granularity} sang {target} (thô → mịn)"
            )
        if target == self._granularity:
            return self

        aggregated: dict[tuple[CashFlowPeriodKey, CashFlowCategory], CashFlowAmount] = {}
        for entry in self._entries:
            rolled_key = entry.period_key.toGranularity(target)
            key = (rolled_key, entry.category)
            if key in aggregated:
                aggregated[key] = aggregated[key].add(entry.amount)
            else:
                aggregated[key] = entry.amount

        rolled_entries = [
            CashFlowSeriesEntry(period_key, category, amount)
            for (period_key, category), amount in aggregated.items()
        ]
        return CashFlowForecastSeries(target, rolled_entries)
