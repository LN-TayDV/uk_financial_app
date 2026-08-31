"""CashFlowCategory — Java path parity."""
from __future__ import annotations

from enum import Enum

from ffr.dom.cashflow.series.cash_flow_direction import CashFlowDirection


class CashFlowCategory(str, Enum):
    CUSTOMER_RECEIPTS = "CUSTOMER_RECEIPTS"
    OTHER_INCOME = "OTHER_INCOME"
    PAYROLL = "PAYROLL"
    SUPPLIER_PAYMENTS = "SUPPLIER_PAYMENTS"
    TAX_PAYMENTS = "TAX_PAYMENTS"
    OTHER_EXPENSE = "OTHER_EXPENSE"

    def direction(self) -> CashFlowDirection:
        if self in (CashFlowCategory.CUSTOMER_RECEIPTS, CashFlowCategory.OTHER_INCOME):
            return CashFlowDirection.INFLOW
        return CashFlowDirection.OUTFLOW
