"""ffr.app.cash_forecast — Application service for CAS-002."""

from __future__ import annotations

from ffr.dom.cash_forecast.cash_forecast import (
    CompareQuery,
    CompareResult,
    ForecastRunQuery,
    ForecastRunResult,
    HomeAlertPayload,
    HomeAlertQuery,
    LockCommand,
    SaveVersionCommand,
    ScenarioVersionDTO,
    UnlockCommand,
)
from ffr.dom.cash_forecast.repository import CashForecastRepository


class CashForecastApplicationService:
    """Orchestrates CashForecastRepository for CAS-002."""

    def __init__(self, repository: CashForecastRepository) -> None:
        self._repo = repository

    def run_forecast(self, query: ForecastRunQuery) -> ForecastRunResult:
        return self._repo.run_forecast(query)

    def save_version(self, cmd: SaveVersionCommand) -> ScenarioVersionDTO:
        return self._repo.save_version(cmd)

    def list_versions(self, scenario_id: str) -> list[ScenarioVersionDTO]:
        return self._repo.list_versions(scenario_id)

    def get_version(self, version_id: str) -> ScenarioVersionDTO | None:
        return self._repo.get_version(version_id)

    def lock_version(self, cmd: LockCommand) -> ScenarioVersionDTO:
        return self._repo.lock_version(cmd)

    def unlock_version(self, cmd: UnlockCommand) -> ScenarioVersionDTO:
        return self._repo.unlock_version(cmd)

    def delete_version(self, version_id: str) -> None:
        self._repo.delete_version(version_id)

    def get_home_alert(self, query: HomeAlertQuery) -> HomeAlertPayload | None:
        return self._repo.get_home_alert(query)

    def compare_versions(self, query: CompareQuery) -> CompareResult:
        return self._repo.compare_versions(query)