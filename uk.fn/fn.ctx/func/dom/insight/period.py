"""Period aggregate — BCTC theo kỳ (pure domain).

Vai trò
------
Đây là **model duy nhất** của một kỳ trong nhóm TSX: số liệu + trạng thái chứng thực +
**provenance** (nguồn, ngày công bố, chuẩn kế toán, đơn vị). `func.app.insight.insight_app_service`
chỉ đọc/ghi model này — không tự định nghĩa thêm một `PeriodFact` riêng.

Trạng thái dữ liệu (`dataStatus`)
---------------------------------
Một kỳ **không** chỉ "có số" hoặc "không có số". Cần phân biệt:
- `real`    — từ nguồn ngoài đã xác minh **và có bằng chứng filing** (accession/số báo cáo).
- `fixture` — dữ liệu demo/mô phỏng nội bộ (không dùng để kết luận nghiệp vụ).
- `partial` — có số nhưng thiếu pack bắt buộc, **hoặc** nguồn ngoài chưa có bằng chứng filing.
- `empty`   — chưa có số liệu nào.

> ⚠ `real` **không** được suy ra chỉ từ `sourceId` khác `FIXTURE_SOURCE_ID`: một nguồn
> ngoài khai báo mà không kèm accession/ngày công bố thì **chưa** được xác minh ⇒ `partial`.

Trạng thái provenance (`provenanceStatus`)
------------------------------------------
- `verified` — mọi dòng nguồn đều có accession + ngày công bố ⇒ truy vết được tới bản filing.
- `partial`  — có dòng nguồn nhưng thiếu accession/ngày công bố ở một phần.
- `none`     — kỳ chỉ còn **giá trị đã chuẩn hoá**, không giữ raw fact.

Giá trị `dataStatus` quyết định `stubApp` — cờ mà UI dùng để cảnh báo người dùng.
"""
from __future__ import annotations

from enum import Enum
from typing import Any

from nts.arc.layer.dom import AggregateRoot, DomainEvent, InvariantViolation

from func.dom.insight.calculators import DUPONT_PACK, ZSCORE_PACK
from func.dom.insight.source_fact import SourceFact, facts_from_payload


class CertStatus(str, Enum):
    DRAFT = "DRAFT"
    CERTIFIED = "CERTIFIED"
    REOPENED = "REOPENED"


class StatementCodes:
    """Bộ mã dòng số liệu theo pack (SSOT: `func.dom.insight.calculators.Code`)."""

    DUPONT = ("DT", "LNST", "TS", "VCSH")
    Z = ("WC", "LN_GIU_LAI", "EBIT", "VCSH", "NO", "TS")


#: Nguồn "demo" mặc định — dữ liệu **không** phải dữ liệu thật.
FIXTURE_SOURCE_ID = "INSIGHT_SEED_DEMO"

DATA_STATUS_REAL = "real"
DATA_STATUS_FIXTURE = "fixture"
DATA_STATUS_PARTIAL = "partial"
DATA_STATUS_EMPTY = "empty"

PROVENANCE_STATUS_VERIFIED = "verified"
PROVENANCE_STATUS_PARTIAL = "partial"
PROVENANCE_STATUS_NONE = "none"


class PeriodFact(AggregateRoot[str]):
    """Số liệu một kỳ + provenance (domain entity, không I/O)."""

    def __init__(
        self,
        period_id: str,
        statements: dict[str, float] | None = None,
        source: dict[str, Any] | None = None,
        facts: list[SourceFact] | None = None,
    ) -> None:
        AggregateRoot.__init__(self)
        self.id = period_id
        self.period_id = period_id
        self.statements: dict[str, float] = dict(statements or {})
        self.cert_status: str = CertStatus.DRAFT.value
        self.certified: bool = False
        self.certified_by: str | None = None
        self.certified_at: str | None = None
        #: Provenance của kỳ (nguồn, ngày công bố, chuẩn kế toán, đơn vị, tag nguồn…).
        self.source: dict[str, Any] = dict(source) if source else {}
        #: **Dòng số liệu gốc** (raw fact) — có thể rỗng khi nguồn không giữ raw fact.
        #: Xem `func.dom.insight.source_fact.SourceFact`.
        self.facts: list[SourceFact] = list(facts) if facts else []

    # ── truy cập số liệu ────────────────────────────────────────────────
    def get(self, code: str) -> float | None:
        return self.statements.get(code)

    def rawFact(self, code: str) -> SourceFact | None:
        """Dòng gốc đầu tiên ứng với internal code (nếu nguồn giữ raw fact)."""
        for fact in self.facts:
            if fact.internal_code == code:
                return fact
        return None

    @property
    def hasRawFacts(self) -> bool:
        return bool(self.facts)

    def hasDupontPack(self) -> bool:
        return all(k in self.statements for k in DUPONT_PACK)

    def hasZPack(self) -> bool:
        return all(k in self.statements for k in ZSCORE_PACK)

    @property
    def has_filing_evidence(self) -> bool:
        """Kỳ này có **bằng chứng filing** (số báo cáo / ngày công bố) hay không?

        Không suy ra từ `sourceId` — một nguồn ngoài khai báo mà không kèm số báo cáo
        thì **chưa** được xác minh, không được tuyên bố `dataStatus = real`.
        """
        source = self.source or {}
        accns = source.get("accessionNumbers")
        if isinstance(accns, (list, tuple)) and any(str(a).strip() for a in accns):
            return True
        if str(source.get("accession") or "").strip():
            return True
        return any(str(f.accession or "").strip() for f in self.facts)

    @property
    def data_status(self) -> str:
        """`real` nếu kỳ đến từ nguồn ngoài **đã xác minh** (có bằng chứng filing);
        `fixture` nếu là dữ liệu demo nội bộ.
        """
        if not self.statements:
            return DATA_STATUS_EMPTY
        source_id = self.source.get("sourceId")
        if source_id and source_id != FIXTURE_SOURCE_ID:
            if not self.has_filing_evidence:
                # Nguồn ngoài nhưng **không** có accession/ngày công bố ⇒ chưa xác minh.
                return DATA_STATUS_PARTIAL
            return DATA_STATUS_REAL if self.hasDupontPack() else DATA_STATUS_PARTIAL
        return DATA_STATUS_FIXTURE if self.hasDupontPack() else DATA_STATUS_PARTIAL

    @property
    def provenance_status(self) -> str:
        """Mức độ truy vết được tới bản filing: `verified` · `partial` · `none`."""
        if not self.facts:
            return PROVENANCE_STATUS_NONE
        if all(
            str(f.accession or "").strip() and str(f.filed or "").strip()
            for f in self.facts
        ):
            return PROVENANCE_STATUS_VERIFIED
        return PROVENANCE_STATUS_PARTIAL

    @property
    def is_real_data(self) -> bool:
        return self.data_status == DATA_STATUS_REAL

    # ── vòng đời chứng thực ──────────────────────────────────────────────
    def certify(self, actor: str, at: str) -> None:
        if not self.hasDupontPack():
            raise InvariantViolation(
                "Thiếu pack Dupont (DT/LNST/TS/VCSH)",
                code="MISSING_DUPONT_PACK",
            )
        if self.cert_status == CertStatus.CERTIFIED.value:
            raise InvariantViolation("Kỳ đã chốt", code="ALREADY_CERTIFIED")
        self.cert_status = CertStatus.CERTIFIED.value
        self.certified = True
        self.certified_by = actor
        self.certified_at = at
        self.raiseEvent(
            DomainEvent(
                name="PeriodCertified",
                payload={"periodId": self.period_id, "actor": actor},
            )
        )

    def reopen(self) -> None:
        self.cert_status = CertStatus.REOPENED.value
        self.certified = False
        self.certified_by = None
        self.certified_at = None
        self.raiseEvent(
            DomainEvent(name="PeriodReopened", payload={"periodId": self.period_id})
        )


__all__ = [
    "CertStatus",
    "StatementCodes",
    "PeriodFact",
    "FIXTURE_SOURCE_ID",
    "DATA_STATUS_REAL",
    "DATA_STATUS_FIXTURE",
    "DATA_STATUS_PARTIAL",
    "DATA_STATUS_EMPTY",
    "PROVENANCE_STATUS_VERIFIED",
    "PROVENANCE_STATUS_PARTIAL",
    "PROVENANCE_STATUS_NONE",
]
