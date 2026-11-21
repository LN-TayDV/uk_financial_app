"""ReadinessService — Application service cho DAT-001 (Readiness Matrix).

Port từ prototype mock sang production domain + repository.
"""
from __future__ import annotations

from typing import Any

from fml.dom.dat.readiness_matrix import PackReadiness, ReadinessMatrix, SourceReadiness, TodoItem
from fml.dom.dat.readiness_matrix_repository import ReadinessMatrixRepository


class ReadinessService:
    """Application service cho ma trận sẵn sàng dữ liệu."""

    def __init__(self, repository: ReadinessMatrixRepository) -> None:
        self._repository = repository

    def find_matrix(self, period_id: str) -> ReadinessMatrix:
        """Tìm ma trận sẵn sàng theo kỳ. Tạo mới nếu chưa có."""
        matrix = self._repository.find_by_period(period_id)
        if matrix is None:
            # Tạo ma trận trống cho kỳ mới
            matrix = ReadinessMatrix(period_id=period_id)
            self._repository.save(matrix)
        return matrix

    def save_matrix(self, matrix: ReadinessMatrix) -> None:
        """Lưu ma trận."""
        self._repository.save(matrix)

    def get_history(
        self,
        from_period: str | None = None,
        to_period: str | None = None,
    ) -> list[dict[str, Any]]:
        """Lấy lịch sử sẵn sàng dữ liệu theo dải kỳ."""
        matrices = self._repository.find_history(from_period, to_period)
        return [
            {
                "periodId": m.period_id,
                "bctc": self._source_status(m, "Dupont", "BCTC") == "OK",
                "arAp": self._source_status(m, "CF-02", "AR") == "OK"
                and self._source_status(m, "CF-02", "AP") == "OK",
                "nh": self._source_status(m, "CF-02", "NH") == "OK",
                "pctReady": m.overall_ready_pct,
            }
            for m in matrices
        ]

    def publish_draft(self, period_id: str) -> dict[str, Any]:
        """Xuất bản nháp kỳ (BR-DAT001-006: disabled nếu có ô LOI)."""
        matrix = self.find_matrix(period_id)
        ok, reason = matrix.can_publish_draft()
        if not ok:
            return {"success": False, "error": reason}
        matrix.set_certification("CERTIFIED")
        self._repository.save(matrix)
        return {"success": True, "certificationId": f"cert-{period_id}"}

    def _source_status(
        self,
        matrix: ReadinessMatrix,
        pack_id: str,
        source_id: str,
    ) -> str:
        """Lấy status của một source trong một pack."""
        for pack in matrix.packs:
            if pack.pack_id == pack_id:
                for src in pack.sources:
                    if src.source_id == source_id:
                        return src.status
        return "MISSING"