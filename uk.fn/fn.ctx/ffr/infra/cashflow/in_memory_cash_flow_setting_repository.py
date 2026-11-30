"""ffr.infra.cashflow — In-memory repository impl cho CashFlowSetting."""

from __future__ import annotations

from ffr.dom.cashflow.cash_flow_setting import CashFlowSetting
from ffr.dom.cashflow.cash_flow_setting_repository import CashFlowSettingRepository
from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.cash_flow_variance_value import CashFlowVarianceValue
from ffr.dom.cashflow.opportunity_cost_rate import OpportunityCostRate


class InMemoryCashFlowSettingRepository(CashFlowSettingRepository):
    """Triển khai in-memory (chỉ dùng dev / prototype) của CashFlowSettingRepository."""

    def __init__(self) -> None:
        self._setting: CashFlowSetting | None = None
        self._seed()

    def _seed(self) -> None:
        self._setting = CashFlowSetting(
            transaction_cost=CashFlowAmount("0.001"),
            cash_flow_variance=CashFlowVarianceValue("0.15"),
            opportunity_cost=OpportunityCostRate("0.08"),
            lower_limit=CashFlowAmount("120000000000"),  # 120 tỷ
        )

    def find(self) -> CashFlowSetting | None:
        return self._setting

    def save(self, setting: CashFlowSetting) -> None:
        self._setting = setting

    def findById(self, key: str) -> CashFlowSetting | None:
        if key == "safety_threshold" and self._setting:
            return self._setting
        return None