"""
func.app.insight.sources.registry — registry nguồn dữ liệu ngoài (app layer).

Mục đích
--------
`POST /api/v1/insight/bctc/import` đã tồn tại và nhận payload ``{periods:[…]}``.
Registry này cho phép **mở rộng payload đó** bằng một khối ``source`` mô tả nguồn dữ liệu:

```json
{
  "orgTaxId": "CIK0001652044",
  "source": {"sourceId": "SEC_EDGAR_XBRL", "cik": "0001652044", "maxPeriods": 6}
}
```

→ server tải dữ liệu thật, chuẩn hoá về internal code, rồi import bằng **đúng** đường
``importBulk`` sẵn có. Không tạo API riêng cho từng nhà cung cấp.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, Callable

from func.dom.insight.statement_map import SOURCE_SCHEMAS, SourceSchema, get_schema

#: Adapter: (params) → payload chuẩn hoá (không import).
AdapterFn = Callable[[dict[str, Any]], dict[str, Any]]


class SourceFetchError(RuntimeError):
    """Lỗi khi lấy dữ liệu từ nguồn ngoài."""

    def __init__(self, message: str, *, code: str = "SOURCE_FETCH_FAILED"):
        super().__init__(message)
        self.code = code


@dataclass(frozen=True)
class SourceFetchResult:
    """Kết quả lấy dữ liệu + provenance."""

    source_id: str
    entity_name: str
    entity_ref: str
    periods: list[dict[str, Any]]
    warnings: list[str] = field(default_factory=list)
    unmapped_codes: list[str] = field(default_factory=list)
    source_meta: dict[str, Any] = field(default_factory=dict)

    def as_dict(self) -> dict[str, Any]:
        return {
            "sourceId": self.source_id,
            "entityName": self.entity_name,
            "entityRef": self.entity_ref,
            "periodCount": len(self.periods),
            "warnings": self.warnings,
            "unmappedCodes": self.unmapped_codes,
            "source": self.source_meta,
        }


def _sec_edgar_adapter(params: dict[str, Any]) -> dict[str, Any]:
    from func.app.insight.sources import sec_edgar

    cik = str(params.get("cik") or params.get("entityRef") or "").strip()
    if not cik:
        raise SourceFetchError("Thiếu `cik` cho nguồn SEC_EDGAR_XBRL", code="SOURCE_MISSING_PARAM")
    max_periods = int(params.get("maxPeriods") or sec_edgar.DEFAULT_MAX_PERIODS)
    restated = bool(params.get("restated", False))
    cache_dir = params.get("cacheDir")
    facts = sec_edgar.fetch_companyfacts(cik, cache_dir=cache_dir)
    return sec_edgar.build_periods(
        facts, max_periods=max_periods, restated=restated
    )


_ADAPTERS: dict[str, AdapterFn] = {
    "SEC_EDGAR_XBRL": _sec_edgar_adapter,
}


def list_sources() -> list[dict[str, Any]]:
    """Danh mục nguồn dữ liệu mà backend hỗ trợ (kèm provenance)."""
    out: list[dict[str, Any]] = []
    for source_id, schema in SOURCE_SCHEMAS.items():
        out.append(
            {
                "sourceId": source_id,
                "label": schema.label,
                "taxonomy": schema.taxonomy,
                "accountingStandard": schema.accounting_standard,
                "currency": schema.currency,
                "periodGrain": schema.period_grain,
                "endpointTemplate": schema.endpoint_template,
                "sourceReference": schema.source_reference,
                "licenseNote": schema.license_note,
                "limitations": schema.limitations,
                "requiredParams": _required_params(source_id),
                "mappedCodes": [m.internal_code for m in schema.mappings],
            }
        )
    return out


def _required_params(source_id: str) -> list[dict[str, Any]]:
    if source_id == "SEC_EDGAR_XBRL":
        return [
            {
                "name": "cik",
                "type": "string",
                "required": True,
                "note": "CIK 10 chữ số của doanh nghiệp (vd `0001652044` cho Alphabet Inc.).",
            },
            {
                "name": "maxPeriods",
                "type": "integer",
                "required": False,
                "note": "Số kỳ tối đa lấy về (mặc định 8).",
            },
            {
                "name": "restated",
                "type": "boolean",
                "required": False,
                "note": "false (mặc định) = số báo cáo gốc; true = bản cập nhật gần nhất.",
            },
        ]
    return []


def get_adapter(source_id: str) -> AdapterFn | None:
    return _ADAPTERS.get(source_id)


def get_source_schema(source_id: str) -> SourceSchema | None:
    return get_schema(source_id)


def build_source_payload(source: dict[str, Any]) -> SourceFetchResult:
    """Chạy adapter theo `source` → kết quả chuẩn hoá sẵn sàng import."""
    source_id = str(source.get("sourceId") or "").strip()
    if not source_id:
        raise SourceFetchError("Thiếu `sourceId`", code="SOURCE_MISSING_ID")
    adapter = get_adapter(source_id)
    if adapter is None:
        raise SourceFetchError(
            f"Nguồn dữ liệu không được hỗ trợ: {source_id!r}", code="SOURCE_UNSUPPORTED"
        )
    raw = adapter(source)
    meta = raw.get("source") or {}
    return SourceFetchResult(
        source_id=source_id,
        entity_name=raw.get("entityName") or "",
        entity_ref=raw.get("cik") or str(source.get("cik") or ""),
        periods=raw.get("periods") or [],
        warnings=list(raw.get("warnings") or []),
        unmapped_codes=list(raw.get("unmappedCodes") or []),
        source_meta=meta,
    )


__all__ = [
    "SourceFetchError",
    "SourceFetchResult",
    "build_source_payload",
    "get_adapter",
    "get_source_schema",
    "list_sources",
]
