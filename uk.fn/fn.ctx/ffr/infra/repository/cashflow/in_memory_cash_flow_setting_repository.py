"""InMemoryCashFlowSettingRepository — Java path parity."""
from __future__ import annotations

from threading import RLock

from ffr.dom.cashflow.cash_flow_setting import CashFlowSetting
from ffr.dom.cashflow.cash_flow_setting_repository import (
    CashFlowSettingRepository,
)


class InMemoryCashFlowSettingRepository(CashFlowSettingRepository):
    def __init__(self) -> None:
        self._store: dict[str, CashFlowSetting] = {}
        self._lock = RLock()

    def find(self) -> CashFlowSetting | None:
        with self._lock:
            return self._store.get(CashFlowSetting.SINGLETON_ID)

    def save(self, setting: CashFlowSetting) -> None:
        with self._lock:
            self._store[CashFlowSetting.SINGLETON_ID] = setting

    def clear(self) -> None:
        with self._lock:
            self._store.clear()
