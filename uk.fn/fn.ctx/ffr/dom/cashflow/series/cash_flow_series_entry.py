"""CashFlowSeriesEntry — Java path parity."""
from __future__ import annotations

from dataclasses import dataclass

from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.series.cash_flow_category import CashFlowCategory
from ffr.dom.cashflow.series.cash_flow_period_key import CashFlowPeriodKey


@dataclass(frozen=True, slots=True)
class CashFlowSeriesEntry:
    period_key: CashFlowPeriodKey
    category: CashFlowCategory
    amount: CashFlowAmount

    def __post_init__(self) -> None:
        if self.period_key is None or self.category is None or self.amount is None:
            raise ValueError("periodKey/category/amount không được null")
