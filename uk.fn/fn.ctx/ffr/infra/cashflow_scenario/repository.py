"""ffr.infra.cashflow_scenario.repository — Repository implementation for scenarios.

Bounded Context: Cash Flow & Liquidity Management (CAS)
Pattern: Repository implementation (concrete) — in-memory fixture.
Production: swap for Django ORM against forecast_scenarios table.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Optional

from ffr.dom.cashflow_scenario.service import (
    ForecastScenarioVO,
    ScenarioListVO,
    ScenarioService,
)


@dataclass
class _ScenarioRow:
    scenario_id: str
    ten_kich_ban: str
    he_so_giam_doanh_thu: float
    so_ngay_tre_thu: float
    bien_dong_lai_suat: float
    nguong_tien_mat_an_toan: float
    he_so_than_cao: float
    mac_dinh: bool
    created_at: str
    updated_at: str


class ScenarioRepository:
    """In-memory repository for forecast scenarios."""

    def __init__(self) -> None:
        self._scenarios: dict[str, _ScenarioRow] = {}
        self._default_id: Optional[str] = None
        self._seed_defaults()

    def _seed_defaults(self) -> None:
        # 3 kịch bản mặc định từ SPEC §4.3 wireframe
        rows = [
            _ScenarioRow(
                scenario_id="SCN-001",
                ten_kich_ban="Cơ sở",
                he_so_giam_doanh_thu=0.0,
                so_ngay_tre_thu=0.0,
                bien_dong_lai_suat=0.0,
                nguong_tien_mat_an_toan=1000000000.0,
                he_so_than_cao=1.5,
                mac_dinh=True,
                created_at="2026-01-01T00:00:00Z",
                updated_at="2026-01-01T00:00:00Z",
            ),
            _ScenarioRow(
                scenario_id="SCN-002",
                ten_kich_ban="Thận trọng",
                he_so_giam_doanh_thu=20.0,
                so_ngay_tre_thu=30.0,
                bien_dong_lai_suat=2.0,
                nguong_tien_mat_an_toan=1500000000.0,
                he_so_than_cao=1.8,
                mac_dinh=False,
                created_at="2026-01-01T00:00:00Z",
                updated_at="2026-01-01T00:00:00Z",
            ),
            _ScenarioRow(
                scenario_id="SCN-003",
                ten_kich_ban="Lạc quan",
                he_so_giam_doanh_thu=-10.0,
                so_ngay_tre_thu=0.0,
                bien_dong_lai_suat=-1.0,
                nguong_tien_mat_an_toan=800000000.0,
                he_so_than_cao=1.2,
                mac_dinh=False,
                created_at="2026-01-01T00:00:00Z",
                updated_at="2026-01-01T00:00:00Z",
            ),
        ]
        for row in rows:
            self._scenarios[row.scenario_id] = row
        self._default_id = "SCN-001"

    def _to_vo(self, row: _ScenarioRow) -> ForecastScenarioVO:
        return ForecastScenarioVO(
            scenario_id=row.scenario_id,
            ten_kich_ban=row.ten_kich_ban,
            he_so_giam_doanh_thu=row.he_so_giam_doanh_thu,
            so_ngay_tre_thu=row.so_ngay_tre_thu,
            bien_dong_lai_suat=row.bien_dong_lai_suat,
            nguong_tien_mat_an_toan=row.nguong_tien_mat_an_toan,
            he_so_than_cao=row.he_so_than_cao,
            mac_dinh=row.mac_dinh,
            created_at=row.created_at,
            updated_at=row.updated_at,
        )

    def list_all(self) -> list[_ScenarioRow]:
        return sorted(self._scenarios.values(), key=lambda r: r.scenario_id)

    def get(self, scenario_id: str) -> Optional[_ScenarioRow]:
        return self._scenarios.get(scenario_id)

    def get_default(self) -> Optional[_ScenarioRow]:
        if self._default_id is None:
            return None
        return self._scenarios.get(self._default_id)

    def add(self, row: _ScenarioRow) -> None:
        self._scenarios[row.scenario_id] = row

    def remove(self, scenario_id: str) -> None:
        self._scenarios.pop(scenario_id, None)
        if self._default_id == scenario_id:
            self._default_id = None

    def set_default(self, scenario_id: str) -> None:
        # Chỉ 1 mặc định — tắt hết trước khi bật mới
        for row in self._scenarios.values():
            object.__setattr__(row, "mac_dinh", False)
        row = self._scenarios.get(scenario_id)
        if row is not None:
            object.__setattr__(row, "mac_dinh", True)
            self._default_id = scenario_id

    def all_as_list_vo(self) -> ScenarioListVO:
        return ScenarioListVO(
            scenarios=[self._to_vo(r) for r in self.list_all()],
            default_scenario_id=self._default_id,
        )
