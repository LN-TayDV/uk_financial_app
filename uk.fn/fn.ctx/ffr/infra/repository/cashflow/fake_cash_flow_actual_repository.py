"""FakeCashFlowActualRepository — Java path parity."""
from __future__ import annotations

from decimal import Decimal
from threading import RLock

from ffr.dom.cashflow.cash_flow_actual import CashFlowActual
from ffr.dom.cashflow.cash_flow_actual_repository import CashFlowActualRepository
from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.cash_flow_period import CashFlowPeriod
from ffr.infra.repository.cashflow.java_random import (
    JavaRandom,
    javaStringHashcode,
)


class FakeCashFlowActualRepository(CashFlowActualRepository):
    def __init__(self) -> None:
        self._store: dict[str, CashFlowActual] = {}
        self._lock = RLock()

    def findByPeriod(self, period: CashFlowPeriod) -> CashFlowActual:
        key = period.value()
        with self._lock:
            if key not in self._store:
                self._store[key] = self._fakeBaseline(period)
            return self._store[key]

    def save(self, actual: CashFlowActual) -> None:
        with self._lock:
            self._store[actual.period.value()] = actual

    def clear(self) -> None:
        with self._lock:
            self._store.clear()

    @staticmethod
    def _fakeBaseline(period: CashFlowPeriod) -> CashFlowActual:
        rnd = JavaRandom(javaStringHashcode(period.value()))
        cfo = CashFlowAmount(Decimal(200 + rnd.nextInt(400)))
        cfi = CashFlowAmount(Decimal(-(50 + rnd.nextInt(150))))
        cff = CashFlowAmount(Decimal(-(20 + rnd.nextInt(100))))
        return CashFlowActual(period, cfo, cfi, cff, None, None)
