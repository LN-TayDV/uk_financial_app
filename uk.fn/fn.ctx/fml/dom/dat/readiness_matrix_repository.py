"""ReadinessMatrixRepository — Repository interface cho ReadinessMatrix (DAT-001)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from fml.dom.dat.readiness_matrix import ReadinessMatrix


class ReadinessMatrixRepository(ABC):
    """Repository interface cho ReadinessMatrix."""

    @abstractmethod
    def find_by_period(self, period_id: str) -> ReadinessMatrix | None:
        """Tìm ma trận sẵn sàng theo kỳ. Trả None nếu chưa có."""
        pass

    @abstractmethod
    def save(self, matrix: ReadinessMatrix) -> None:
        """Lưu ma trận (upsert)."""
        pass

    @abstractmethod
    def find_history(self, from_period: str | None, to_period: str | None) -> list[ReadinessMatrix]:
        """Lấy lịch sử ma trận trong dải kỳ."""
        pass