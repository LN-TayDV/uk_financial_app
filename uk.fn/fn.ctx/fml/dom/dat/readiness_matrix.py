"""ReadinessMatrix — Aggregate root cho ma tran san sang du lieu (DAT-001).

Dai dien cho trang thai san sang du lieu cua mot ky phan tich.
La cong kiem soat (gate) cho tat ca cac man analytics downstream (CFN-001, CFN-002, CAS-001, v.v.).

Business rules (SPEC DAT-001 §5.2 / domain/design.md §6):
  - BR-DAT001-001: TrangThaiO = "Du" iff: source exists AND data quality OK AND asOf fresh
  - BR-DAT001-002: TrangThaiO = "Stale" iff: source exists AND asOf > threshold
  - BR-DAT001-003: TrangThaiO = "Loi" iff: source exists AND validation errors
  - BR-DAT001-004: TrangThaiO = "Thieu" iff: source does not exist
  - BR-DAT001-006: Publish nhap disabled neu co o LOI
  - BR-DAT001-007: Chot so disabled neu co o THIEU hoac LOI
  - BR-DAT001-008: Chot so du (co confirm) neu chi co o STALE
"""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


@dataclass(frozen=True, slots=True)
class SourceReadiness:
    """Trang thai san sang cua mot nguon du lieu trong mot pack."""

    source_id: str
    status: str  # OK | STALE | MISSING | ERROR
    as_of: str | None = None
    error_count: int | None = None
    deep_link: str | None = None


@dataclass(frozen=True, slots=True)
class PackReadiness:
    """Trang thai san sang cua mot pack (nhom cac nguon)."""

    pack_id: str
    label: str
    sources: list[SourceReadiness]
    overall_status: str  # READY | WARNING | MISSING | ERROR


@dataclass(frozen=True, slots=True)
class TodoItem:
    """Viec can lam (deep-link den man DATA tuong ung)."""

    action: str
    priority: str  # HIGH | MEDIUM | LOW
    deep_link: str | None = None


class ReadinessMatrix:
    """Aggregate root cho ma tran san sang du lieu (pack × nguon) theo mot ky."""

    def __init__(
        self,
        period_id: str,
        packs: list[PackReadiness] | None = None,
        certification_status: str = "DRAFT",
        todo_list: list[TodoItem] | None = None,
    ) -> None:
        self.period_id = period_id
        self.packs = list(packs or [])
        self.certification_status = certification_status
        self.todo_list = list(todo_list or [])
        self.refreshed_at: str | None = None

    # --- derived (BR-DAT001-001/002/003/004) ---
    @property
    def overall_ready_pct(self) -> float:
        """Ty le pack Du (READY) tren tong so pack (0-100)."""
        if not self.packs:
            return 0.0
        ready_count = sum(1 for p in self.packs if p.overall_status == "READY")
        return round((ready_count / len(self.packs)) * 100, 2)

    @property
    def has_error_cell(self) -> bool:
        """Co it it mot source co status ERROR."""
        return any(
            s.status == "ERROR" for p in self.packs for s in p.sources
        )

    @property
    def has_missing_cell(self) -> bool:
        """Co it it mot source co status MISSING."""
        return any(
            s.status == "MISSING" for p in self.packs for s in p.sources
        )

    @property
    def has_stale_cell(self) -> bool:
        """Co it it mot source co status STALE."""
        return any(
            s.status == "STALE" for p in self.packs for s in p.sources
        )

    # --- business rules (BR-DAT001-006/007/008) ---
    def can_publish_draft(self) -> tuple[bool, str | None]:
        """BR-DAT001-006: Publish nhap disabled neu co o LOI."""
        if self.has_error_cell:
            return False, "Co o du lieu Loi — khong cho phep xuat ban nhap"
        return True, None

    def can_certify(self) -> tuple[bool, str | None]:
        """BR-DAT001-007/008: Chot so disabled neu co THIEU/LOI; cho phep (confirm) neu chi STALE."""
        if self.has_error_cell or self.has_missing_cell:
            return False, "Co o Thieu hoac Loi — khong cho phep chot so"
        if self.has_stale_cell:
            return True, "Co o Stale — can xac nhan truoc khi chot so"
        return True, None

    # --- mutation ---
    def set_certification(self, status: str) -> None:
        """Thay doi trang thai chung nhan (DRAFT/CERTIFIED)."""
        self.certification_status = status

    def set_refreshed_at(self, timestamp: str) -> None:
        """Ghi thoi diem lam moi."""
        self.refreshed_at = timestamp

    def to_dict(self) -> dict[str, Any]:
        """Serialize sang wire format (JSON-compatible)."""
        return {
            "periodId": self.period_id,
            "packs": [
                {
                    "packId": p.pack_id,
                    "label": p.label,
                    "overallStatus": p.overall_status,
                    "sources": [
                        {
                            "sourceId": s.source_id,
                            "status": s.status,
                            "asOf": s.as_of,
                            "errorCount": s.error_count,
                            "deepLink": s.deep_link,
                        }
                        for s in p.sources
                    ],
                }
                for p in self.packs
            ],
            "overallReadyPct": self.overall_ready_pct,
            "certificationStatus": self.certification_status,
            "todoList": [
                {
                    "action": t.action,
                    "priority": t.priority,
                    "deepLink": t.deep_link,
                }
                for t in self.todo_list
            ],
        }
