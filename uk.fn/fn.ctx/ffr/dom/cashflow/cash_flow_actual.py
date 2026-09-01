"""CashFlowActual — Java path parity."""
from __future__ import annotations

from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.cash_flow_period import CashFlowPeriod
from nts.arc.layer.dom import AggregateRoot


class CashFlowActual(AggregateRoot[str]):
    def __init__(
        self,
        period: CashFlowPeriod,
        cfo: CashFlowAmount | None,
        cfi: CashFlowAmount | None,
        cff: CashFlowAmount | None,
        capex: CashFlowAmount | None,
        change_nwc: CashFlowAmount | None,
    ) -> None:
        AggregateRoot.__init__(self)
        self.id = period.value()
        self._period = period
        self._cfo = cfo
        self._cfi = cfi
        self._cff = cff
        self._capex = capex
        self._change_nwc = change_nwc

    @property
    def period(self) -> CashFlowPeriod:
        return self._period

    @property
    def cfo(self) -> CashFlowAmount | None:
        return self._cfo

    @property
    def cfi(self) -> CashFlowAmount | None:
        return self._cfi

    @property
    def cff(self) -> CashFlowAmount | None:
        return self._cff

    @property
    def capex(self) -> CashFlowAmount | None:
        return self._capex

    @property
    def changeNwc(self) -> CashFlowAmount | None:
        return self._change_nwc

    def update(
        self,
        cfo: CashFlowAmount | None,
        cfi: CashFlowAmount | None,
        cff: CashFlowAmount | None,
        capex: CashFlowAmount | None,
        change_nwc: CashFlowAmount | None,
    ) -> None:
        self._cfo = cfo
        self._cfi = cfi
        self._cff = cff
        self._capex = capex
        self._change_nwc = change_nwc
