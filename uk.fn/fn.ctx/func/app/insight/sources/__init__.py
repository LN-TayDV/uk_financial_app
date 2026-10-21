"""
func.app.insight.sources — adapter nguồn dữ liệu ngoài cho chuỗi Insight (app layer, có I/O).

Mỗi adapter trả về **payload đúng contract** của `POST /api/v1/insight/bctc/import`:
`{orgTaxId, schemaVersion, overwriteDraft, periods: [{periodId, statements, source}]}`.

Nguyên tắc
----------
1. Adapter **không** tự tính chỉ tiêu — chỉ chuẩn hoá dữ liệu về internal code.
2. Mỗi kỳ mang **provenance** (nguồn, ngày công bố, ngày chốt dữ liệu, chuẩn kế toán, đơn vị).
3. Dữ liệu thiếu được **báo cáo**, không điền 0.
4. Không nhúng secret; không trả raw response ra ngoài API.
"""
from __future__ import annotations

from func.app.insight.sources.registry import (
    SourceFetchError,
    SourceFetchResult,
    build_source_payload,
    get_adapter,
    list_sources,
)

__all__ = [
    "SourceFetchError",
    "SourceFetchResult",
    "build_source_payload",
    "get_adapter",
    "list_sources",
]
