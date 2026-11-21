"""CashFlowSettingService — Java path parity."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal

from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.cash_flow_setting import CashFlowSetting
from ffr.dom.cashflow.cash_flow_setting_repository import (
    CashFlowSettingRepository,
)
from ffr.dom.cashflow.cash_flow_variance_value import CashFlowVarianceValue
from ffr.dom.cashflow.opportunity_cost_rate import OpportunityCostRate


@dataclass(frozen=True, slots=True)
class CashFlowSettingDto:
    transaction_cost: Decimal | None
    cash_flow_variance: Decimal | None
    opportunity_cost: Decimal | None
    lower_limit: Decimal | None
    configured: bool

    @staticmethod
    def fromDomain(setting: CashFlowSetting) -> CashFlowSettingDto:
        return CashFlowSettingDto(
            transaction_cost=_vAmount(setting.transactionCost),
            cash_flow_variance=_vVariance(setting.cashFlowVariance),
            opportunity_cost=_vRate(setting.opportunityCost),
            lower_limit=_vAmount(setting.lowerLimit),
            configured=setting.isConfigured(),
        )

    @staticmethod
    def empty() -> CashFlowSettingDto:
        return CashFlowSettingDto(None, None, None, None, False)

    def toWire(self) -> dict:
        return {
            "transactionCost": _num(self.transaction_cost),
            "cashFlowVariance": _num(self.cash_flow_variance),
            "opportunityCost": _num(self.opportunity_cost),
            "lowerLimit": _num(self.lower_limit),
            "configured": self.configured,
        }


def _vAmount(amount: CashFlowAmount | None) -> Decimal | None:
    return None if amount is None else amount.v()


def _vVariance(value: CashFlowVarianceValue | None) -> Decimal | None:
    return None if value is None else value.v()


def _vRate(value: OpportunityCostRate | None) -> Decimal | None:
    return None if value is None else value.v()


def _num(value: Decimal | None) -> float | None:
    return None if value is None else float(value)


class CashFlowSettingService:
    def __init__(self, repository: CashFlowSettingRepository) -> None:
        self._repository = repository

    def find(self) -> CashFlowSettingDto:
        setting = self._repository.find()
        if setting is None:
            return CashFlowSettingDto.empty()
        return CashFlowSettingDto.fromDomain(setting)

    def save(self, dto: CashFlowSettingDto) -> None:
        setting = self._repository.find() or CashFlowSetting(None, None, None, None)
        setting.update(
            CashFlowAmount.of(dto.transaction_cost),
            CashFlowVarianceValue.of(dto.cash_flow_variance),
            OpportunityCostRate.of(dto.opportunity_cost),
            CashFlowAmount.of(dto.lower_limit),
        )
        self._repository.save(setting)
