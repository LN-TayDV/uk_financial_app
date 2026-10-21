"""
func.app.insight.sources.sec_edgar — adapter SEC EDGAR XBRL company facts → internal code.

Nguồn
----
- Endpoint: ``https://data.sec.gov/api/xbrl/companyfacts/CIK{cik10}.json``
- Tài liệu: SEC "EDGAR Application Programming Interfaces" — https://www.sec.gov/search-filings/edgar-application-programming-interfaces
- Taxonomy: US GAAP (``us-gaap``) — https://xbrl.fasb.org/

Quy tắc lấy kỳ
---------------
1. Chỉ nhận số liệu từ form ``10-K`` (báo cáo thường niên đã kiểm toán).
2. Kỳ = **năm tài chính** (kỳ kéo dài ~365 ngày đối với dòng lưu chuyển; dòng dư sở dùng
   ngày kết thúc kỳ). Nếu một kỳ có nhiều số liệu cùng ngày kết thúc (do 10-K sau báo cáo lại),
   mặc định lấy **số báo cáo gốc** (bản 10-K đầu tiên công bố kỳ đó) để tránh "nhìn sau" —
   đặt ``restated=True`` để lấy bản cập nhật gần nhất.
3. Đơn vị: USD (không quy đổi). Số liệu trong companyfacts đã ở **đơn vị gốc** (USD), không phải nghìn USD.

Giới hạn
--------
- Chỉ phủ doanh nghiệp nộp XBRL (chủ yếu Mỹ). Không có dữ liệu thị trường ⇒ không tính được
  các biến thể Altman cần **giá trị thị trường** của vốn chủ (chỉ dùng được biến thể dùng
  sổ sách).
- Không tự động scrape: adapter chỉ gọi **API chính thức** của SEC với ``User-Agent`` khai báo.
"""
from __future__ import annotations

import json
import os
import urllib.error
import urllib.request
from dataclasses import dataclass
from datetime import date, datetime
from pathlib import Path
from typing import Any

from func.dom.insight.statement_map import (
    SEC_EDGAR_SCHEMA,
    SEC_FILING_INDEX_TEMPLATE,
    SourceSchema,
    sec_filing_url,
)

#: Người dùng mặc định cho header `User-Agent` của SEC.
#: SEC yêu cầu client nêu tên + địa chỉ liên hệ. Có thể ghi đè bằng biến môi trường
#: ``FINORA_SEC_USER_AGENT`` — **không** nhúng secret trong mã nguồn.
DEFAULT_USER_AGENT = "Finora Analytics (open-source research prototype; contact: finora-dev@example.com)"

#: Số kỳ tối đa lấy về (mặc định) — đủ cho chuỗi 5 năm.
DEFAULT_MAX_PERIODS = 8

#: Ngưỡng độ dài kỳ (ngày) để coi là kỳ năm.
ANNUAL_DURATION_DAYS = 365
ANNUAL_DURATION_TOLERANCE = 10


class SecEdgarError(RuntimeError):
    """Lỗi khi gọi SEC EDGAR (mạng, rate-limit, CIK không hợp lệ)."""

    def __init__(self, message: str, *, code: str = "SEC_FETCH_FAILED"):
        super().__init__(message)
        self.code = code


@dataclass(frozen=True)
class FactRow:
    """Một dòng số liệu XBRL đã chuẩn hoá."""

    tag: str
    unit: str
    end: str
    start: str | None
    val: float
    accn: str
    fy: int | None
    fp: str | None
    form: str
    filed: str
    frame: str | None = None


def _us_gaap_node(facts: dict) -> dict:
    """Lấy node taxonomy `us-gaap`.

    Chấp nhận **cả hai** cấu trúc:
    - payload SEC đầy đủ: ``{"cik":…, "facts": {"us-gaap": {…}}}``
    - node taxonomy trực tiếp: ``{"us-gaap": {…}}``
    """
    if "us-gaap" in facts:
        return facts.get("us-gaap") or {}
    inner = facts.get("facts") or {}
    return inner.get("us-gaap") or {}


def _rows_for_tag(facts: dict, tag: str) -> list[FactRow]:
    node = _us_gaap_node(facts).get(tag)
    if not node:
        return []
    out: list[FactRow] = []
    for unit, items in (node.get("units") or {}).items():
        for it in items:
            val = it.get("val")
            if val is None:
                continue
            out.append(
                FactRow(
                    tag=tag,
                    unit=unit,
                    end=str(it.get("end") or ""),
                    start=it.get("start"),
                    val=float(val),
                    accn=str(it.get("accn") or ""),
                    fy=it.get("fy"),
                    fp=it.get("fp"),
                    form=str(it.get("form") or ""),
                    filed=str(it.get("filed") or ""),
                    frame=it.get("frame"),
                )
            )
    return out


def _is_annual(row: FactRow) -> bool:
    if row.start is None:
        return True  # dòng dư sở (balance sheet) — áp dụng tại ngày kết thúc kỳ
    days = (date.fromisoformat(row.end) - date.fromisoformat(row.start)).days
    return abs(days - ANNUAL_DURATION_DAYS) <= ANNUAL_DURATION_TOLERANCE


def select_annual_rows(
    facts: dict,
    tags: tuple[str, ...],
    *,
    forms: tuple[str, ...] = ("10-K",),
    restated: bool = False,
) -> dict[str, dict[str, FactRow]]:
    """Chọn 1 dòng đại diện cho mỗi (tag, ngày kết thúc kỳ).

    Trả về ``{tag: {periodEnd: FactRow}}``.
    """
    out: dict[str, dict[str, FactRow]] = {}
    for tag in tags:
        chosen: dict[str, FactRow] = {}
        for row in _rows_for_tag(facts, tag):
            if row.form not in forms:
                continue
            if not row.end:
                continue
            if not _is_annual(row):
                continue
            if row.unit not in ("USD", "shares", "USD/shares", "pure"):
                continue
            prev = chosen.get(row.end)
            if prev is None:
                chosen[row.end] = row
                continue
            # restated=True → lấy bản công bố mới nhất; ngược lại → bản gốc (đầu tiên)
            take_new = (row.filed > prev.filed) if restated else (row.filed < prev.filed)
            if take_new:
                chosen[row.end] = row
        out[tag] = chosen
    return out


def _fiscal_year_label(end: str, row: FactRow) -> str:
    """Nhãn năm tài chính theo cách doanh nghiệp tự báo (`fy` của 10-K gốc)."""
    if row.fy:
        return str(row.fy)
    return end[:4]


def select_fiscal_year_labels(facts: dict, tags: tuple[str, ...]) -> dict[str, str]:
    """Nhãn năm tài chính của mỗi kỳ, lấy theo **báo cáo gốc**.

    Vì sao không lấy `fy` của dòng đã chọn?
    ------------------------------------
    Một kỳ có thể xuất hiện trong nhiều bản 10-K (bản gốc + các bản so sánh của năm sau).
    Trường `fy` của bản so sánh trỏ về **năm của bản 10-K đang đọc**, không phải năm tài
    chính của kỳ → lấy theo nó sẽ gán sai nhãn (vd kỳ 2023-12-31 bị gán "2025").
    Vì vậy nhãn được gắn theo **10-K đầu tiên công bố kỳ đó** (bản gốc).
    """
    earliest: dict[str, tuple[str, str]] = {}
    for tag in tags:
        for row in _rows_for_tag(facts, tag):
            if row.form != "10-K" or not row.end:
                continue
            if not _is_annual(row):
                continue
            current = earliest.get(row.end)
            if current is None or row.filed < current[0]:
                earliest[row.end] = (row.filed, _fiscal_year_label(row.end, row))
    return {end: label for end, (_filed, label) in earliest.items()}


def build_periods(
    companyfacts: dict,
    *,
    schema: SourceSchema = SEC_EDGAR_SCHEMA,
    max_periods: int = DEFAULT_MAX_PERIODS,
    restated: bool = False,
) -> dict[str, Any]:
    """Chuẩn hoá companyfacts → payload ``bctc/import`` (pure — không I/O, test được offline)."""
    entity_name = companyfacts.get("entityName") or "Unknown"
    cik = str(companyfacts.get("cik") or "").zfill(10)

    all_tags: list[str] = []
    for m in schema.mappings:
        for t in m.source_tags:
            if t not in all_tags:
                all_tags.append(t)

    selected = select_annual_rows(companyfacts, tuple(all_tags), restated=restated)
    fy_labels = select_fiscal_year_labels(companyfacts, tuple(all_tags))

    # Gom các ngày kết thúc kỳ ứng viên
    ends: set[str] = set()
    for tag_rows in selected.values():
        ends.update(tag_rows.keys())
    if not ends:
        raise SecEdgarError("Không tìm thấy dòng số liệu năm nào trong companyfacts", code="SEC_NO_FACTS")

    def _end_key(end: str) -> str:
        return end

    ordered_ends = sorted(ends, key=_end_key)[-max_periods:]

    periods: list[dict[str, Any]] = []
    warnings: list[str] = []
    unmapped: list[str] = []
    missing_by_period: dict[str, list[str]] = {}

    for end in ordered_ends:
        statements: dict[str, float] = {}
        used_tags: dict[str, str] = {}
        filed_dates: list[str] = []
        accns: list[str] = []
        #: Dòng số liệu **gốc** (raw fact) — giữ lại để màn "Chi tiết chỉ tiêu" hiển thị
        #: trung thực nguồn của từng ô và kiểm chứng lại giá trị đã chuẩn hoá.
        facts: list[dict[str, Any]] = []

        for m in schema.mappings:
            if m.derived:
                continue
            picked = None
            for t in m.source_tags:
                row = selected.get(t, {}).get(end)
                if row is not None:
                    picked = (t, row)
                    break
            if picked is None:
                continue
            tag, row = picked
            statements[m.internal_code] = row.val
            used_tags[m.internal_code] = tag
            filed_dates.append(row.filed)
            accns.append(row.accn)
            facts.append(
                {
                    "internalCode": m.internal_code,
                    "tag": tag,
                    "unit": row.unit,
                    "value": row.val,
                    # SEC báo **USD** (đơn vị gốc) ⇒ không quy đổi; `normalizedValue`
                    # vẫn được ghi để UI không phải tự suy ra quy tắc nhân.
                    "unitScale": m.unit_scale,
                    "normalizedValue": row.val * m.unit_scale,
                    "periodStart": row.start,
                    "periodEnd": row.end,
                    "accession": row.accn,
                    "form": row.form,
                    "filed": row.filed,
                    "frame": row.frame,
                    "derived": False,
                    "derivedRule": None,
                    "sourceName": schema.source_id,
                    "filingUrl": sec_filing_url(cik, row.accn),
                }
            )

        # Dòng suy diễn
        for m in schema.mappings:
            if not m.derived:
                continue
            if m.internal_code == "WC":
                ca = statements.get("TS_NHANH")
                cl = statements.get("NO_NHANH")
                if ca is not None and cl is not None:
                    statements["WC"] = ca - cl
                    derived_accn = accns[0] if accns else None
                    facts.append(
                        {
                            "internalCode": "WC",
                            "tag": None,
                            "unit": "USD",
                            "value": ca - cl,
                            "unitScale": 1.0,
                            "normalizedValue": ca - cl,
                            "periodStart": None,
                            "periodEnd": end,
                            "accession": derived_accn,
                            "form": "10-K",
                            "filed": min(filed_dates) if filed_dates else None,
                            "frame": None,
                            "derived": True,
                            "derivedRule": m.derived_rule,
                            "sourceName": schema.source_id,
                            "filingUrl": sec_filing_url(cik, derived_accn),
                        }
                    )

        required_for_dupont = ("DT", "LNST", "TS", "VCSH")
        absent = [c for c in required_for_dupont if c not in statements]
        if absent:
            missing_by_period[end] = absent

        fy_label = fy_labels.get(end) or end[:4]
        source_label = f"{schema.label} · {entity_name} · {end}"
        periods.append(
            {
                "periodId": f"{fy_label}-FY",
                "statements": statements,
                "facts": facts,
                "source": {
                    "sourceId": schema.source_id,
                    "sourceLabel": source_label,
                    "taxonomy": schema.taxonomy,
                    "accountingStandard": schema.accounting_standard,
                    "currency": schema.currency,
                    "periodGrain": "Y",
                    "periodEnd": end,
                    "fiscalYearLabel": fy_label,
                    # Ngày công bố **bản gốc** của kỳ (10-K đầu tiên) + công bố gần nhất.
                    "filedAt": min(filed_dates) if filed_dates else None,
                    "latestFiledAt": max(filed_dates) if filed_dates else None,
                    "accessionNumbers": sorted(set(accns)),
                    "filingUrlTemplate": SEC_FILING_INDEX_TEMPLATE,
                    "entityName": entity_name,
                    "cik": cik,
                    "tagMap": used_tags,
                    "valueBasis": "as-reported" if not restated else "as-restated",
                },
            }
        )

    # Dòng nào **không** lấy được ở bất kỳ kỳ nào → báo ra để không âm thầm bỏ sót.
    tracked_codes = ("DT", "LNST", "TS", "VCSH", "WC", "EBIT", "NO", "TIEN", "TS_NHANH", "NO_NHANH")
    for code in tracked_codes:
        if not any(code in p["statements"] for p in periods):
            unmapped.append(code)

    if missing_by_period:
        warnings.append(
            "Các kỳ thiếu pack Dupont: "
            + ", ".join(f"{k} ({'/'.join(v)})" for k, v in sorted(missing_by_period.items()))
        )

    return {
        "entityName": entity_name,
        "cik": cik,
        "periods": periods,
        "warnings": warnings,
        "unmappedCodes": unmapped,
        "source": {
            "sourceId": schema.source_id,
            "label": schema.label,
            "taxonomy": schema.taxonomy,
            "accountingStandard": schema.accounting_standard,
            "currency": schema.currency,
            "periodGrain": schema.period_grain,
            "sourceReference": schema.source_reference,
            "licenseNote": schema.license_note,
            "limitations": schema.limitations,
            "valueBasis": "as-reported" if not restated else "as-restated",
            "maxPeriods": max_periods,
        },
    }


def fetch_companyfacts(
    cik: str,
    *,
    user_agent: str | None = None,
    timeout: int = 60,
    cache_dir: str | Path | None = None,
) -> dict[str, Any]:
    """Tải companyfacts từ SEC (có cache đĩa tuỳ chọn)."""
    cik10 = cik.strip().zfill(10)
    if not cik10.isdigit() or len(cik10) != 10:
        raise SecEdgarError(f"CIK không hợp lệ: {cik!r}", code="SEC_INVALID_CIK")

    ua = user_agent or os.environ.get("FINORA_SEC_USER_AGENT") or DEFAULT_USER_AGENT
    url = SEC_EDGAR_SCHEMA.endpoint_template.format(cik10=cik10)

    cache_path: Path | None = None
    if cache_dir:
        cache_path = Path(cache_dir) / f"companyfacts-CIK{cik10}.json"
        if cache_path.exists():
            try:
                return json.loads(cache_path.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                pass

    request = urllib.request.Request(
        url,
        headers={
            "User-Agent": ua,
            "Accept-Encoding": "gzip, deflate",
            "Accept": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=timeout) as resp:  # noqa: S310 — URL cố định, SEC chính thức
            raw = resp.read()
            if resp.headers.get("Content-Encoding") == "gzip":
                import gzip

                raw = gzip.decompress(raw)
            payload = json.loads(raw.decode("utf-8"))
    except urllib.error.HTTPError as exc:
        raise SecEdgarError(
            f"SEC EDGAR trả về HTTP {exc.code} cho CIK {cik10}",
            code="SEC_HTTP_ERROR",
        ) from exc
    except urllib.error.URLError as exc:
        raise SecEdgarError(
            f"Không gọi được SEC EDGAR: {exc.reason}", code="SEC_NETWORK_ERROR"
        ) from exc

    if cache_path is not None:
        try:
            cache_path.parent.mkdir(parents=True, exist_ok=True)
            cache_path.write_text(json.dumps(payload), encoding="utf-8")
        except OSError:
            pass
    return payload


__all__ = [
    "DEFAULT_MAX_PERIODS",
    "DEFAULT_USER_AGENT",
    "FactRow",
    "SecEdgarError",
    "build_periods",
    "fetch_companyfacts",
    "select_annual_rows",
    "select_fiscal_year_labels",
]
