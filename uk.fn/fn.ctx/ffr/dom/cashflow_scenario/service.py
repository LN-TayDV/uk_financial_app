"""ffr.dom.cashflow_scenario.service — Domain service for Cash Flow Forecast Scenarios (CAS-102).

Bounded Context: Cash Flow & Liquidity Management (CAS)
Pattern: Domain Service (ABC) — pure business logic, injectable.
"""

from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Optional


@dataclass(frozen=True)
class ForecastScenarioVO:
    scenario_id: str
    ten_kich_ban: str
    he_so_giam_doanh_thu: float      # 0-100 (%)
    so_ngay_tre_thu: float           # 0-90 (days)
    bien_dong_lai_suat: float        # -10 to +10 (%)
    nguong_tien_mat_an_toan: float   # VND; > 0
    he_so_than_cao: float            # 1.0-2.0
    mac_dinh: bool
    created_at: str
    updated_at: str

    def as_dict(self) -> dict:
        return {
            "scenarioId": self.scenario_id,
            "tenKichBan": self.ten_kich_ban,
            "heSoGiamDoanhThu": self.he_so_giam_doanh_thu,
            "soNgayTreThu": self.so_ngay_tre_thu,
            "bienDongLaiSuat": self.bien_dong_lai_suat,
            "nguongTienMatAnToan": self.nguong_tien_mat_an_toan,
            "heSoThanCao": self.he_so_than_cao,
            "macDinh": self.mac_dinh,
            "createdAt": self.created_at,
            "updatedAt": self.updated_at,
        }


@dataclass(frozen=True)
class ScenarioListVO:
    scenarios: list[ForecastScenarioVO]
    default_scenario_id: Optional[str]


class ScenarioService(ABC):
    """Quản lý kịch bản dự báo dòng tiền."""

    @abstractmethod
    def list_scenarios(self) -> ScenarioListVO:
        """Lấy danh sách kịch bản + kịch bản mặc định."""
        raise NotImplementedError

    @abstractmethod
    def create_scenario(self, data: dict) -> ForecastScenarioVO:
        """Tạo kịch bản mới."""
        raise NotImplementedError

    @abstractmethod
    def update_scenarios(self, scenarios: list[dict]) -> ScenarioListVO:
        """Thay thế toàn bộ danh sách kịch bản (batch save)."""
        raise NotImplementedError

    @abstractmethod
    def delete_scenario(self, scenario_id: str) -> None:
        """Xóa một kịch bản."""
        raise NotImplementedError

    @abstractmethod
    def set_default_scenario(self, scenario_id: str) -> ScenarioListVO:
        """Đặt kịch bản mặc định (chỉ 1 mặc định trên toàn hệ thống)."""
        raise NotImplementedError
