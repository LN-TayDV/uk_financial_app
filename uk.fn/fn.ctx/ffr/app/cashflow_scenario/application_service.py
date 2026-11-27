"""ffr.app.cashflow_scenario.application_service — Application service for CAS-102.

Bounded Context: Cash Flow & Liquidity Management (CAS)
Pattern: Application Service — orchestrates domain service + repository.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Optional

from ffr.dom.cashflow_scenario.service import (
    ForecastScenarioVO,
    ScenarioListVO,
    ScenarioService,
)
from ffr.infra.cashflow_scenario.repository import ScenarioRepository


@dataclass
class ScenarioListRequest:
    pass


@dataclass
class ScenarioListResponse:
    scenarios: list[dict]
    default_scenario_id: Optional[str]


@dataclass
class ScenarioCreateRequest:
    data: dict


@dataclass
class ScenarioCreateResponse:
    scenario: ForecastScenarioVO


@dataclass
class ScenarioBatchUpdateRequest:
    scenarios: list[dict]


@dataclass
class ScenarioBatchUpdateResponse:
    scenarios: list[dict]
    default_scenario_id: Optional[str]


@dataclass
class ScenarioDeleteRequest:
    scenario_id: str


@dataclass
class ScenarioDeleteResponse:
    ok: bool


@dataclass
class ScenarioSetDefaultRequest:
    scenario_id: str


@dataclass
class ScenarioSetDefaultResponse:
    scenarios: list[dict]
    default_scenario_id: Optional[str]


class ScenarioApplicationService:
    """Orchestrates ScenarioService + ScenarioRepository."""

    def __init__(self, domain_service: ScenarioService, repository: ScenarioRepository):
        self._domain = domain_service
        self._repo = repository

    def list_scenarios(self, _request: ScenarioListRequest) -> ScenarioListResponse:
        vo = self._domain.list_scenarios()
        return ScenarioListResponse(
            scenarios=[s.as_dict() for s in vo.scenarios],
            default_scenario_id=vo.default_scenario_id,
        )

    def create_scenario(self, request: ScenarioCreateRequest) -> ScenarioCreateResponse:
        vo = self._domain.create_scenario(request.data)
        return ScenarioCreateResponse(scenario=vo)

    def update_scenarios(
        self, request: ScenarioBatchUpdateRequest
    ) -> ScenarioBatchUpdateResponse:
        vo = self._domain.update_scenarios(request.scenarios)
        return ScenarioBatchUpdateResponse(
            scenarios=[s.as_dict() for s in vo.scenarios],
            default_scenario_id=vo.default_scenario_id,
        )

    def delete_scenario(self, request: ScenarioDeleteRequest) -> ScenarioDeleteResponse:
        self._domain.delete_scenario(request.scenario_id)
        return ScenarioDeleteResponse(ok=True)

    def set_default_scenario(
        self, request: ScenarioSetDefaultRequest
    ) -> ScenarioSetDefaultResponse:
        vo = self._domain.set_default_scenario(request.scenario_id)
        return ScenarioSetDefaultResponse(
            scenarios=[s.as_dict() for s in vo.scenarios],
            default_scenario_id=vo.default_scenario_id,
        )


class ScenarioServiceImpl(ScenarioService):
    """Concrete ScenarioService backed by ScenarioRepository."""

    def __init__(self, repository: ScenarioRepository):
        self._repo = repository

    def list_scenarios(self) -> ScenarioListVO:
        return self._repo.all_as_list_vo()

    def create_scenario(self, data: dict) -> ForecastScenarioVO:
        import uuid

        scenario_id = f"SCN-{uuid.uuid4().hex[:8].upper()}"
        row = _ScenarioRow(
            scenario_id=scenario_id,
            ten_kich_ban=data.get("tenKichBan", ""),
            he_so_giam_doanh_thu=float(data.get("heSoGiamDoanhThu", 0)),
            so_ngay_tre_thu=float(data.get("soNgayTreThu", 0)),
            bien_dong_lai_suat=float(data.get("bienDongLaiSuat", 0)),
            nguong_tien_mat_an_toan=float(data.get("nguongTienMatAnToan", 0)),
            he_so_than_cao=float(data.get("heSoThanCao", 1.0)),
            mac_dinh=bool(data.get("macDinh", False)),
            created_at=data.get("createdAt", ""),
            updated_at=data.get("updatedAt", ""),
        )
        # Business rule: only 1 default
        if row.mac_dinh:
            self._repo.set_default(scenario_id)
        self._repo.add(row)
        return self._repo.to_vo(row)

    def update_scenarios(self, scenarios: list[dict]) -> ScenarioListVO:
        # Full list replace
        for s in scenarios:
            sid = s.get("scenarioId")
            existing = self._repo.get(sid)
            if existing is None:
                continue
            updated = _ScenarioRow(
                scenario_id=sid,
                ten_kich_ban=s.get("tenKichBan", existing.ten_kich_ban),
                he_so_giam_doanh_thu=float(
                    s.get("heSoGiamDoanhThu", existing.he_so_giam_doanh_thu)
                ),
                so_ngay_tre_thu=float(
                    s.get("soNgayTreThu", existing.so_ngay_tre_thu)
                ),
                bien_dong_lai_suat=float(
                    s.get("bienDongLaiSuat", existing.bien_dong_lai_suat)
                ),
                nguong_tien_mat_an_toan=float(
                    s.get("nguongTienMatAnToan", existing.nguong_tien_mat_an_toan)
                ),
                he_so_than_cao=float(
                    s.get("heSoThanCao", existing.he_so_than_cao)
                ),
                mac_dinh=bool(s.get("macDinh", existing.mac_dinh)),
                created_at=existing.created_at,
                updated_at=s.get("updatedAt", existing.updated_at),
            )
            if updated.mac_dinh:
                self._repo.set_default(sid)
            self._repo.add(updated)
        return self._repo.all_as_list_vo()

    def delete_scenario(self, scenario_id: str) -> None:
        self._repo.remove(scenario_id)

    def set_default_scenario(self, scenario_id: str) -> ScenarioListVO:
        self._repo.set_default(scenario_id)
        return self._repo.all_as_list_vo()


# _ScenarioRow is defined in the repository module
from ffr.infra.cashflow_scenario.repository import _ScenarioRow  # noqa: E402
