"""ffr.dom.cash_forecast.repository — Repository port for CAS-002."""

from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.cash_forecast.cash_forecast import (
    CompareQuery,
    CompareResult,
    ForecastRunQuery,
    ForecastRunResult,
    HomeAlertQuery,
    HomeAlertPayload,
    SaveVersionCommand,
    ScenarioVersionDTO,
    LockCommand,
    UnlockCommand,
)


class CashForecastRepository(ABC):
    """Cổng truy xuất dữ liệu dự báo dòng tiền (CAS-002)."""

    @abstractmethod
    def run_forecast(self, query: ForecastRunQuery) -> ForecastRunResult:
        """Chạy dự báo 13 tuần."""
        raise NotImplementedError

    @abstractmethod
    def save_version(self, cmd: SaveVersionCommand) -> ScenarioVersionDTO:
        """Lưu phiên bản dự báo."""
        raise NotImplementedError

    @abstractmethod
    def list_versions(self, scenario_id: str) -> list[ScenarioVersionDTO]:
        """Lấy danh sách phiên bản của kịch bản."""
        raise NotImplementedError

    @abstractmethod
    def get_version(self, version_id: str) -> ScenarioVersionDTO | None:
        """Lấy chi tiết phiên bản."""
        raise NotImplementedError

    @abstractmethod
    def lock_version(self, cmd: LockCommand) -> ScenarioVersionDTO:
        """Khóa phiên bản."""
        raise NotImplementedError

    @abstractmethod
    def unlock_version(self, cmd: UnlockCommand) -> ScenarioVersionDTO:
        """Mở khóa phiên bản."""
        raise NotImplementedError

    @abstractmethod
    def delete_version(self, version_id: str) -> None:
        """Xóa phiên bản."""
        raise NotImplementedError

    @abstractmethod
    def get_home_alert(self, query: HomeAlertQuery) -> HomeAlertPayload | None:
        """Lấy payload cảnh báo cho HOME (E2)."""
        raise NotImplementedError

    @abstractmethod
    def compare_versions(self, query: CompareQuery) -> CompareResult:
        """So sánh 2 phiên bản."""
        raise NotImplementedError