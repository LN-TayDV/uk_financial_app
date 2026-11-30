"""ffr.app.b03_report — Application service for CAS-003."""

from __future__ import annotations

from ffr.dom.b03_report.b03_report import (
    B03ExportQuery,
    B03FilingDTO,
    B03GenerateCommand,
    B03GenerateResult,
    B03ImportCommand,
    B03Query,
    B03RangeDTO,
    B03RangeQuery,
    CrossCheckResult,
)
from ffr.dom.b03_report.repository import B03ReportRepository


class B03ReportApplicationService:
    """Orchestrates B03ReportRepository for CAS-003 (UC-CF-03)."""

    def __init__(self, repository: B03ReportRepository) -> None:
        self._repo = repository

    def get_filing(self, query: B03Query) -> B03FilingDTO | None:
        return self._repo.get_filing(query)

    def get_range(self, query: B03RangeQuery) -> B03RangeDTO | None:
        return self._repo.get_range(query)

    def generate(self, cmd: B03GenerateCommand) -> B03GenerateResult:
        return self._repo.generate(cmd)

    def import_b03(self, cmd: B03ImportCommand) -> None:
        self._repo.import_b03(cmd)

    def export_pdf(self, query: B03ExportQuery) -> bytes:
        return self._repo.export_pdf(query)

    def cross_check(self, period_id: str) -> CrossCheckResult:
        return self._repo.cross_check(period_id)