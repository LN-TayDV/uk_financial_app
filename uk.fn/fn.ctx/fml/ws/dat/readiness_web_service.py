"""ReadinessWebService — Web service layer cho DAT-001 (Readiness Matrix).

Thin facade over ReadinessService, expose methods cho API router.
"""
from __future__ import annotations

from typing import Any

from fml.app.dat.readiness_service import ReadinessService
from fml.infra.repository.dat.in_memory_readiness_matrix_repository import (
    InMemoryReadinessMatrixRepository,
)


class ReadinessWebService:
    """Web service cho Readiness Matrix (DAT-001)."""

    def __init__(self) -> None:
        self._service = ReadinessService(InMemoryReadinessMatrixRepository())

    def find_matrix(self, period_id: str) -> dict[str, Any]:
        """Tìm ma trận sẵn sàng theo kỳ."""
        matrix = self._service.find_matrix(period_id)
        return matrix.to_dict()

    def get_history(self, from_period: str | None, to_period: str | None) -> list[dict[str, Any]]:
        """Lấy lịch sử sẵn sàng dữ liệu."""
        return self._service.get_history(from_period, to_period)

    def publish_draft(self, period_id: str) -> dict[str, Any]:
        """Xuất bản nháp kỳ."""
        return self._service.publish_draft(period_id)