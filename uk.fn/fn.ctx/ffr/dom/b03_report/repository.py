"""ffr.dom.b03_report.repository — Repository port for CAS-003."""

from __future__ import annotations

from abc import ABC, abstractmethod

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


class B03ReportRepository(ABC):
    """Cổng truy xuất dữ liệu báo cáo B03 (CAS-003)."""

    @abstractmethod
    def get_filing(self, query: B03Query) -> B03FilingDTO | None:
        """Lấy B03 2 cột (chế độ nộp)."""
        raise NotImplementedError

    @abstractmethod
    def get_range(self, query: B03RangeQuery) -> B03RangeDTO | None:
        """Lấy B03 dải 5 năm (chế độ insight)."""
        raise NotImplementedError

    @abstractmethod
    def generate(self, cmd: B03GenerateCommand) -> B03GenerateResult:
        """Tạo báo cáo gián tiếp."""
        raise NotImplementedError

    @abstractmethod
    def import_b03(self, cmd: B03ImportCommand) -> None:
        """Import B03 từ DATA-02/06."""
        raise NotImplementedError

    @abstractmethod
    def export_pdf(self, query: B03ExportQuery) -> bytes:
        """Xuất PDF mẫu B03 FILING_2COL."""
        raise NotImplementedError

    @abstractmethod
    def cross_check(self, period_id: str) -> CrossCheckResult:
        """Đối chiếu B03 tiền cuối kỳ vs CF-01."""
        raise NotImplementedError