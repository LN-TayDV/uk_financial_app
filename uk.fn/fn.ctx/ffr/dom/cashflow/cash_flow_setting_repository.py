"""CashFlowSettingRepository — port (Java path parity)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.cashflow.cash_flow_setting import CashFlowSetting


class CashFlowSettingRepository(ABC):
    @abstractmethod
    def find(self) -> CashFlowSetting | None: ...

    @abstractmethod
    def save(self, setting: CashFlowSetting) -> None: ...
