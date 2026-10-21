"""
func.dom.insight.source_fact — **dòng số liệu gốc** của một kỳ (raw fact).

Vì sao cần giữ raw fact
-----------------------
`PeriodFact.statements` chỉ chứa **giá trị đã chuẩn hoá** theo internal code
(`DT`, `LNST`, `TS` …). Người đọc số đó **không** biết:
- dòng đó đến từ tag XBRL nào (`RevenueFromContractWithCustomer…` hay `Revenues`),
- đơn vị gốc của dòng là gì,
- số liệu được công bố trong bản 10-K nào (`accession`), ngày nào (`filed`),
- kỳ nào (`start`/`end`).

Vì vậy mỗi kỳ có thể giữ thêm danh sách `SourceFact` — **một dòng cho mỗi giá trị
đã ánh xạ**, kèm metadata gốc. Đây là cơ sở để màn "Chi tiết chỉ tiêu" hiển thị tab
**Dữ liệu nguồn** một cách trung thực (không bịa) và để **kiểm chứng lại** giá trị
từ chính raw fact (recompute) thay vì chỉ tin vào giá trị đã chuẩn hoá.

Nguyên tắc
----------
1. `SourceFact` là **bất biến** (`frozen`) — là dữ liệu, không có hành vi.
2. Dòng **suy diễn** (vd `WC = TS_NHANH − NO_NHANH`) phải được đánh dấu `derived=True`
   và kèm `derived_rule` — không được trộn với số báo cáo trực tiếp.
3. `PeriodFact.facts` **có thể rỗng** — khi đó UI phải nói rõ "chỉ còn giá trị đã
   chuẩn hoá", **không** được tự bịa dòng nguồn.
4. Mỗi dòng mang **đơn vị gốc** (`unit`) + **hệ số quy đổi** (`unit_scale`) + **giá trị đã
   chuẩn hoá** (`normalized_value`) ⇒ người đọc biết con số trên báo cáo gốc và con số
   Finora dùng để tính là bao nhiêu, không phải tự nhân.
"""
from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class SourceFact:
    """Một giá trị gốc của kỳ, đã ánh xạ sang internal code."""

    #: Internal code của Finora (`DT`, `LNST`, `TS` …) — SSOT: `func.dom.insight.calculators.Code`.
    internal_code: str
    #: Nhãn gốc của nguồn (vd tag XBRL `RevenueFromContractWithCustomer…`).
    tag: str | None = None
    #: Đơn vị gốc của dòng (vd `USD`) — **không** phải đơn vị hiển thị.
    unit: str | None = None
    #: Giá trị gốc (chưa chuẩn hoá quy đổi đơn vị).
    value: float | None = None
    #: Ngày bắt đầu kỳ (dòng lưu chuyển) — `None` với dòng dư sở.
    period_start: str | None = None
    #: Ngày kết thúc kỳ.
    period_end: str | None = None
    #: Mã nộp bộ (accession number) của bản báo cáo chứa dòng này.
    accession: str | None = None
    #: Loại báo cáo (vd `10-K`).
    form: str | None = None
    #: Ngày công bố.
    filed: str | None = None
    #: Frame XBRL (vd `CY2024`) — có thể `None`.
    frame: str | None = None
    #: True nếu giá trị được **suy diễn** từ dòng khác (không phải số báo cáo trực tiếp).
    derived: bool = False
    #: Công thức suy diễn (mô tả, không thực thi).
    derived_rule: str | None = None
    #: Hệ số quy đổi từ **đơn vị gốc** sang đơn vị chuẩn của Finora (vd nguồn báo
    #: nghìn USD ⇒ `1000`). `1.0` = không quy đổi. Xem `statement_map.FieldMapping.unit_scale`.
    unit_scale: float = 1.0
    #: Giá trị **đã chuẩn hoá** (sau khi nhân `unit_scale`) — đây là giá trị thực sự
    #: dùng để tính. `None` khi không quy đổi (bằng `value`).
    normalized_value: float | None = None
    #: Tên nguồn (vd `SEC_EDGAR_XBRL`) — để UI ghi rõ dòng số liệu đến từ đâu.
    source_name: str | None = None
    #: Link tới bản filing chứa dòng số liệu (nếu nguồn cung cấp).
    filing_url: str | None = None

    @property
    def effective_value(self) -> float | None:
        """Giá trị dùng để tính — ưu tiên `normalized_value`, fallback `value`."""
        if self.normalized_value is not None:
            return self.normalized_value
        return self.value

    def as_dict(self) -> dict:
        return {
            "internalCode": self.internal_code,
            "tag": self.tag,
            "unit": self.unit,
            "value": self.value,
            "normalizedValue": self.normalized_value,
            "unitScale": self.unit_scale,
            "periodStart": self.period_start,
            "periodEnd": self.period_end,
            "accession": self.accession,
            "form": self.form,
            "filed": self.filed,
            "frame": self.frame,
            "derived": self.derived,
            "derivedRule": self.derived_rule,
            "sourceName": self.source_name,
            "filingUrl": self.filing_url,
        }


def facts_from_payload(rows: object) -> list[SourceFact]:
    """Dựng `SourceFact` từ payload JSON (khoá camelCase) — bỏ qua dòng hỏng.

    Hàm thuần — dùng được ở app layer lẫn test.
    """
    out: list[SourceFact] = []
    if not isinstance(rows, list):
        return out
    for row in rows:
        if not isinstance(row, dict):
            continue
        code = row.get("internalCode") or row.get("internal_code")
        if not code:
            continue
        value = row.get("value")
        try:
            numeric = None if value is None else float(value)
        except (TypeError, ValueError):
            numeric = None
        normalized = row.get("normalizedValue") or row.get("normalized_value")
        try:
            normalized_num = None if normalized is None else float(normalized)
        except (TypeError, ValueError):
            normalized_num = None
        scale = row.get("unitScale") or row.get("unit_scale") or 1.0
        try:
            scale_num = float(scale)
        except (TypeError, ValueError):
            scale_num = 1.0
        out.append(
            SourceFact(
                internal_code=str(code),
                tag=row.get("tag"),
                unit=row.get("unit"),
                value=numeric,
                period_start=row.get("periodStart") or row.get("period_start"),
                period_end=row.get("periodEnd") or row.get("period_end"),
                accession=row.get("accession"),
                form=row.get("form"),
                filed=row.get("filed"),
                frame=row.get("frame"),
                derived=bool(row.get("derived", False)),
                derived_rule=row.get("derivedRule") or row.get("derived_rule"),
                unit_scale=scale_num,
                normalized_value=normalized_num,
                source_name=row.get("sourceName") or row.get("source_name"),
                filing_url=row.get("filingUrl") or row.get("filing_url"),
            )
        )
    return out


__all__ = ["SourceFact", "facts_from_payload"]
