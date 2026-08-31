"""CashFlowForecastSeriesService — Java path parity."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal

from nts.arc.time.general_date import GeneralDate
from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.series.cash_flow_category import CashFlowCategory
from ffr.dom.cashflow.series.cash_flow_direction import CashFlowDirection
from ffr.dom.cashflow.series.cash_flow_forecast_series import (
    CashFlowForecastSeries,
)
from ffr.dom.cashflow.series.cash_flow_forecast_series_repository import (
    CashFlowForecastSeriesRepository,
)
from ffr.dom.cashflow.series.cash_flow_period_key import CashFlowPeriodKey
from ffr.dom.cashflow.series.cash_flow_series_granularity import (
    CashFlowSeriesGranularity,
)


_FAKE_OPENING_BALANCE = CashFlowAmount(Decimal("1000"))


@dataclass(frozen=True, slots=True)
class CashFlowSeriesRequestDto:
    granularity: str
    year: int
    month: int
    day: int
    bucket_count: int


@dataclass(frozen=True, slots=True)
class SeriesPointDto:
    period_label: str
    category_amounts: dict[str, Decimal]
    total_inflow: Decimal
    total_outflow: Decimal
    net_change: Decimal
    balance: Decimal

    def toWire(self) -> dict:
        return {
            "periodLabel": self.period_label,
            "categoryAmounts": {k: float(v) for k, v in self.category_amounts.items()},
            "totalInflow": float(self.total_inflow),
            "totalOutflow": float(self.total_outflow),
            "netChange": float(self.net_change),
            "balance": float(self.balance),
        }


@dataclass(frozen=True, slots=True)
class CashFlowForecastSeriesDto:
    granularity: str
    points: list[SeriesPointDto]

    def toWire(self) -> dict:
        return {
            "granularity": self.granularity,
            "points": [p.toWire() for p in self.points],
        }


class CashFlowForecastSeriesService:
    def __init__(self, repository: CashFlowForecastSeriesRepository) -> None:
        self._repository = repository

    def find(self, request: CashFlowSeriesRequestDto) -> CashFlowForecastSeriesDto:
        granularity = CashFlowSeriesGranularity[request.granularity]
        reference_end = GeneralDate.ymd(request.year, request.month, request.day)
        series = self._repository.findSeries(
            granularity, reference_end, request.bucket_count
        )
        balances = series.runningBalances(_FAKE_OPENING_BALANCE)

        points: list[SeriesPointDto] = []
        for i, key in enumerate(series.periodKeys()):
            by_category = {
                category.name: _amountAt(series, key, category)
                for category in CashFlowCategory
            }
            points.append(
                SeriesPointDto(
                    period_label=key.label(),
                    category_amounts=by_category,
                    total_inflow=series.totalByDirection(
                        key, CashFlowDirection.INFLOW
                    ).v(),
                    total_outflow=series.totalByDirection(
                        key, CashFlowDirection.OUTFLOW
                    ).v(),
                    net_change=series.netChange(key).v(),
                    balance=balances[i].balance.v(),
                )
            )
        return CashFlowForecastSeriesDto(granularity=granularity.name, points=points)


def _amountAt(
    series: CashFlowForecastSeries,
    key: CashFlowPeriodKey,
    category: CashFlowCategory,
) -> Decimal:
    for entry in series.entries():
        if entry.period_key == key and entry.category == category:
            return entry.amount.v()
    return Decimal("0")
