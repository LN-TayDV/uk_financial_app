"""CashFlowActualRepository — port (Java path parity)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.cashflow.cash_flow_actual import CashFlowActual
from ffr.dom.cashflow.cash_flow_period import CashFlowPeriod


class CashFlowActualRepository(ABC):
    @abstractmethod
    def findByPeriod(self, period: CashFlowPeriod) -> CashFlowActual: ...

    @abstractmethod
    def save(self, actual: CashFlowActual) -> None: ...
