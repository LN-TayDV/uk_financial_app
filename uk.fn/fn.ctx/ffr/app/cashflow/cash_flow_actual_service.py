"""CashFlowActualService — Java path parity."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal

from ffr.dom.cashflow.cash_flow_actual import CashFlowActual
from ffr.dom.cashflow.cash_flow_actual_repository import CashFlowActualRepository
from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.cash_flow_period import CashFlowPeriod


@dataclass(frozen=True, slots=True)
class CashFlowActualDto:
    period: str
    cfo: Decimal | None
    cfi: Decimal | None
    cff: Decimal | None
    capex: Decimal | None
    change_nwc: Decimal | None

    @staticmethod
    def fromDomain(actual: CashFlowActual) -> CashFlowActualDto:
        return CashFlowActualDto(
            period=actual.period.value(),
            cfo=_v(actual.cfo),
            cfi=_v(actual.cfi),
            cff=_v(actual.cff),
            capex=_v(actual.capex),
            change_nwc=_v(actual.changeNwc),
        )

    def toWire(self) -> dict:
        return {
            "period": self.period,
            "cfo": _num(self.cfo),
            "cfi": _num(self.cfi),
            "cff": _num(self.cff),
            "capex": _num(self.capex),
            "changeNwc": _num(self.change_nwc),
        }


def _v(amount: CashFlowAmount | None) -> Decimal | None:
    return None if amount is None else amount.v()


def _num(value: Decimal | None) -> float | None:
    return None if value is None else float(value)


class CashFlowActualService:
    def __init__(self, repository: CashFlowActualRepository) -> None:
        self._repository = repository

    def find(self, period: str) -> CashFlowActualDto:
        return CashFlowActualDto.fromDomain(
            self._repository.findByPeriod(CashFlowPeriod(period))
        )

    def save(self, dto: CashFlowActualDto) -> None:
        period = CashFlowPeriod(dto.period)
        actual = self._repository.findByPeriod(period)
        actual.update(
            CashFlowAmount.of(dto.cfo),
            CashFlowAmount.of(dto.cfi),
            CashFlowAmount.of(dto.cff),
            CashFlowAmount.of(dto.capex),
            CashFlowAmount.of(dto.change_nwc),
        )
        self._repository.save(actual)
